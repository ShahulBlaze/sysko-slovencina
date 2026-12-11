package com.shahul.sysko;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Locale;
import java.util.Set;

/**
 * Sysko's Slovenčina — native Android shell.
 * Shows the bundled web app (assets/www) in a WebView and gives it Android's
 * own text-to-speech (window.AndroidTTS) and speech recognition (window.AndroidSTT),
 * because the Web Speech API does not work inside an Android WebView.
 */
public class MainActivity extends Activity implements TextToSpeech.OnInitListener {

    private static final int REQ_MIC = 42;
    private static final Locale SLOVAK = new Locale("sk", "SK");

    private WebView web;
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;
    private volatile String pendingText = null;
    private volatile float rate = 0.95f;
    private volatile float pitch = 1.0f;
    private volatile String voiceName = "";
    private SpeechRecognizer recognizer;
    private boolean pendingListen = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        // The app's pages are local files; let them reach the Friends database (Firebase) online.
        s.setAllowUniversalAccessFromFileURLs(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if ("file".equals(u.getScheme())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient());
        web.addJavascriptInterface(new TtsBridge(), "AndroidTTS");
        web.addJavascriptInterface(new SttBridge(), "AndroidSTT");

        tts = new TextToSpeech(this, this);
        web.loadUrl("file:///android_asset/www/index.html");
    }

    /* ---------------- text to speech ---------------- */

    @Override
    public void onInit(int status) {
        if (status != TextToSpeech.SUCCESS) return;
        applyVoice();
        tts.setOnUtteranceProgressListener(new android.speech.tts.UtteranceProgressListener() {
            @Override public void onStart(String id) { js("window.__ttsStart && window.__ttsStart()"); }
            @Override public void onDone(String id) { js("window.__ttsDone && window.__ttsDone()"); }
            @Override public void onError(String id) { js("window.__ttsDone && window.__ttsDone()"); }
        });
        ttsReady = true;
        String t = pendingText;
        pendingText = null;
        if (t != null) speakNow(t);
    }

    private void applyVoice() {
        if (tts == null) return;
        Voice chosen = null;
        try {
            Set<Voice> all = tts.getVoices();
            if (all != null) {
                for (Voice v : all) {
                    if (!"sk".equals(v.getLocale().getLanguage())) continue;
                    if (v.getName().equals(voiceName)) { chosen = v; break; }
                    if (chosen == null) chosen = v;
                }
            }
        } catch (Exception ignored) { }
        if (chosen != null) {
            tts.setVoice(chosen);
        } else {
            tts.setLanguage(SLOVAK);
        }
    }

    private void speakNow(String text) {
        if (tts == null) return;
        tts.setSpeechRate(rate);
        tts.setPitch(pitch);
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "sysko" + System.currentTimeMillis());
    }

    private class TtsBridge {
        @JavascriptInterface
        public void speak(String text, float speechRate) {
            speakPitch(text, speechRate, 1.0f);
        }

        /** Same as speak, with a voice pitch so each cartoon character sounds different. */
        @JavascriptInterface
        public void speakPitch(String text, float speechRate, float voicePitch) {
            rate = speechRate;
            pitch = voicePitch;
            if (!ttsReady) { pendingText = text; return; }
            speakNow(text);
        }

        @JavascriptInterface
        public void stop() {
            if (tts != null) tts.stop();
        }

        @JavascriptInterface
        public String voices() {
            JSONArray out = new JSONArray();
            if (!ttsReady || tts == null) return out.toString();
            try {
                Set<Voice> all = tts.getVoices();
                if (all != null) {
                    for (Voice v : all) {
                        if (!"sk".equals(v.getLocale().getLanguage())) continue;
                        JSONObject o = new JSONObject();
                        o.put("name", v.getName());
                        o.put("network", v.isNetworkConnectionRequired());
                        Set<String> f = v.getFeatures();
                        o.put("installed", f == null || !f.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED));
                        out.put(o);
                    }
                }
            } catch (Exception ignored) { }
            return out.toString();
        }

        @JavascriptInterface
        public void setVoice(String name) {
            voiceName = name == null ? "" : name;
            if (ttsReady) applyVoice();
        }

        @JavascriptInterface
        public int status() {
            if (!ttsReady || tts == null) return -9;
            return tts.isLanguageAvailable(SLOVAK);
        }

        @JavascriptInterface
        public void installData() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        Intent i = new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA);
                        startActivity(i);
                    } catch (Exception e) {
                        try { startActivity(new Intent("com.android.settings.TTS_SETTINGS")); } catch (Exception ignored) { }
                    }
                }
            });
        }
    }

    /* ---------------- speech recognition ---------------- */

    private class SttBridge {
        @JavascriptInterface
        public boolean available() {
            return SpeechRecognizer.isRecognitionAvailable(MainActivity.this);
        }

        @JavascriptInterface
        public void start(String lang) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() { startListening(); }
            });
        }

        @JavascriptInterface
        public void stop() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() { if (recognizer != null) recognizer.stopListening(); }
            });
        }
    }

    private void startListening() {
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            pendingListen = true;
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
            return;
        }
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            sendError("unavailable");
            return;
        }
        if (tts != null) tts.stop();
        if (recognizer != null) {
            recognizer.destroy();
            recognizer = null;
        }
        recognizer = SpeechRecognizer.createSpeechRecognizer(this);
        recognizer.setRecognitionListener(new RecognitionListener() {
            @Override public void onReadyForSpeech(Bundle params) { }
            @Override public void onBeginningOfSpeech() { }
            @Override public void onRmsChanged(float rmsdB) { }
            @Override public void onBufferReceived(byte[] buffer) { }
            @Override public void onEndOfSpeech() { }
            @Override public void onPartialResults(Bundle partialResults) { }
            @Override public void onEvent(int eventType, Bundle params) { }

            @Override
            public void onError(int error) {
                String code;
                if (error == SpeechRecognizer.ERROR_NO_MATCH || error == SpeechRecognizer.ERROR_SPEECH_TIMEOUT) code = "no-speech";
                else if (error == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS) code = "not-allowed";
                else if (error == SpeechRecognizer.ERROR_NETWORK || error == SpeechRecognizer.ERROR_NETWORK_TIMEOUT) code = "network";
                else if (error == 12 || error == 13) code = "language"; // language not supported / unavailable
                else code = "error";
                sendError(code);
            }

            @Override
            public void onResults(Bundle results) {
                ArrayList<String> list = results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                JSONArray a = new JSONArray();
                if (list != null) for (String t : list) a.put(t);
                js("window.__sttResult && window.__sttResult(" + a.toString() + ")");
            }
        });

        Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "sk-SK");
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, "sk-SK");
        intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
        intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, false);
        recognizer.startListening(intent);
    }

    private void sendError(String code) {
        js("window.__sttError && window.__sttError(" + JSONObject.quote(code) + ")");
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode != REQ_MIC) return;
        boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
        boolean wanted = pendingListen;
        pendingListen = false;
        if (granted && wanted) startListening();
        else if (!granted) sendError("not-allowed");
    }

    /* ---------------- helpers & lifecycle ---------------- */

    private void js(final String code) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() { if (web != null) web.evaluateJavascript(code, null); }
        });
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        web.evaluateJavascript("(window.__androidBack && window.__androidBack()) ? 'yes' : 'no'", value -> {
            if (!"\"yes\"".equals(value)) MainActivity.super.onBackPressed();
        });
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (tts != null) tts.stop();
        if (recognizer != null) recognizer.cancel();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) { tts.stop(); tts.shutdown(); tts = null; }
        if (recognizer != null) { recognizer.destroy(); recognizer = null; }
        if (web != null) { web.destroy(); web = null; }
        super.onDestroy();
    }
}

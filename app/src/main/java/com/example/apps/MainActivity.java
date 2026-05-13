package com.example.apps;

import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {

    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        webView = findViewById(R.id.webView);
        
        // Configure WebView
        WebSettings webSettings = webView.getSettings();
        webSettings.setJavaScriptEnabled(true);
        webSettings.setDomStorageEnabled(true); // Needed for some modern JS features
        webSettings.setAllowFileAccess(true);
        webSettings.setAllowContentAccess(true);

        // Ensure links open inside the app instead of an external browser
        webView.setWebViewClient(new WebViewClient());

        // Load the local website from assets
        webView.loadUrl("file:///android_asset/www/index.html");
    }

    // Handle back button navigation in WebView
    @Override
    public void onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}


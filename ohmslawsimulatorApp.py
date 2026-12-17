from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(page_title="Ohm's Law Simulator", layout="centered")

base_dir = Path(__file__).parent
html_content = (base_dir / "index.html").read_text(encoding="utf-8")
css_content = (base_dir / "styles.css").read_text(encoding="utf-8")
js_content = (base_dir / "script.js").read_text(encoding="utf-8")

full_html = (
    html_content
    .replace("<!-- CSS_PLACEHOLDER -->", f"<style>{css_content}</style>")
    .replace("<!-- JS_PLACEHOLDER -->", f"<script>{js_content}</script>")
)

components.html(full_html, height=540, scrolling=False)

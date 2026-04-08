from PIL import Image

def get_bg_color(path):
    img = Image.open(path).convert("RGB")
    print(f"Top-left pixel: {img.getpixel((0,0))}")

get_bg_color(r"C:\Users\Student\.gemini\antigravity\brain\eeecf0a1-6c7a-49e2-972b-2bcc6bd5b0f0\logo_white_bg_1775624108337.png")

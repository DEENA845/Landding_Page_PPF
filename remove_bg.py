from PIL import Image

def remove_background(input_path, output_path):
    print(f"Opening image: {input_path}")
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    new_data = []
    # Using a threshold to catch near-white pixels
    for item in datas:
        # If the pixel is white (255, 255, 255), set it to transparent
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)

    img.putdata(new_data)
    img.save(output_path, "PNG")
    print(f"Saved transparent image to: {output_path}")

if __name__ == "__main__":
    remove_background(
        r"C:\Users\Student\.gemini\antigravity\brain\eeecf0a1-6c7a-49e2-972b-2bcc6bd5b0f0\logo_white_bg_1775624108337.png",
        r"d:\123\Landing_page_ppf\images\logo_final.png"
    )

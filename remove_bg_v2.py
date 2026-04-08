from PIL import Image, ImageChops

def remove_bg_floodfill(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    
    # Create a mask by floodfilling from the corners
    bg = Image.new("RGBA", img.size, (255, 255, 255, 0))
    
    # We'll use a simpler approach: any pixel close to the corner color is transparent
    data = img.getdata()
    bg_color = data[0]
    
    new_data = []
    for item in data:
        # If the pixel is very light (near white)
        if item[0] > 230 and item[1] > 230 and item[2] > 230:
            new_data.append((0, 0, 0, 0))
        else:
            new_data.append(item)
            
    img.putdata(new_data)
    img.save(output_path, "PNG")
    print(f"Processed {input_path} -> {output_path}")

if __name__ == "__main__":
    remove_bg_floodfill(
        r"C:\Users\Student\.gemini\antigravity\brain\eeecf0a1-6c7a-49e2-972b-2bcc6bd5b0f0\logo_white_bg_1775624108337.png",
        r"d:\123\Landing_page_ppf\images\logo_final.png"
    )

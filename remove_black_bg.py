from PIL import Image

def remove_black_bg(input_path, output_path):
    print(f"Opening logo image: {input_path}")
    img = Image.open(input_path).convert("RGBA")
    data = img.getdata()
    
    new_data = []
    # Identify the background color from the corner (it's black)
    for item in data:
        # Check if the pixel is near-black
        if item[0] < 15 and item[1] < 15 and item[2] < 15:
            new_data.append((0, 0, 0, 0)) # Set to fully transparent
        else:
            # For non-transparent pixels, make sure they have full opacity
            new_data.append((item[0], item[1], item[2], 255))
            
    img.putdata(new_data)
    img.save(output_path, "PNG")
    print(f"SUCCESS: Transparent logo saved to {output_path}")

if __name__ == "__main__":
    remove_black_bg(
        r"d:\123\Landing_page_ppf\images\logo.png",
        r"d:\123\Landing_page_ppf\images\logo_final.png"
    )

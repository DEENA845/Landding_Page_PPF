from PIL import Image

def crop_logo(input_path, output_path):
    print(f"Opening image: {input_path}")
    img = Image.open(input_path).convert("RGBA")
    
    # Get the bounding box of non-transparent pixels
    bbox = img.getbbox()
    if bbox:
        # Crop to the bounding box
        img_cropped = img.crop(bbox)
        img_cropped.save(output_path, "PNG")
        print(f"Cropped image saved to: {output_path}")
    else:
        print("Error: Could not find any non-transparent pixels to crop.")

if __name__ == "__main__":
    crop_logo(
        r"d:\123\Landing_page_ppf\images\logo_final.png",
        r"d:\123\Landing_page_ppf\images\logo_final.png" # Overwrite
    )

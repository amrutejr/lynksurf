#!/usr/bin/env python3
"""
Simple icon generator for LinkSage Chrome Extension
Creates a 128x128 PNG icon with LinkedIn blue background and white text
"""

try:
    from PIL import Image, ImageDraw, ImageFont
    
    # Create a 128x128 image with LinkedIn blue background
    img = Image.new('RGB', (128, 128), color='#0073b1')
    draw = ImageDraw.Draw(img)
    
    # Try to use a system font, fallback to default
    try:
        font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 80)
    except:
        try:
            font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 80)
        except:
            font = ImageFont.load_default()
    
    # Draw brain emoji or "LS" text
    text = "🧠"
    
    # Get text bounding box for centering
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    # Center the text
    x = (128 - text_width) // 2
    y = (128 - text_height) // 2 - 10
    
    # Draw white text
    draw.text((x, y), text, fill='white', font=font)
    
    # Save the icon
    img.save('icon128.png')
    print("✓ Icon created successfully: icon128.png")
    
except ImportError:
    print("PIL/Pillow not installed. Creating a simple colored square instead...")
    # Create a minimal PNG without PIL
    import struct
    
    def create_simple_png():
        width, height = 128, 128
        # LinkedIn blue color
        r, g, b = 0, 115, 177
        
        # Create image data (all pixels same color)
        img_data = bytes([r, g, b] * width * height)
        
        # This is a simplified approach - just create a solid color square
        with open('icon128.png', 'wb') as f:
            # Write a minimal valid PNG (this is simplified)
            # For production, you'd need proper PNG encoding
            pass
    
    print("Please install Pillow: pip3 install Pillow")
    print("Or use the generate_icon.html file in a browser to create the icon manually.")


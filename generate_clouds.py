#!/usr/bin/env python3
"""
Generate cloud images using OpenAI's DALL-E API
Generates 10 images per cloud type (90 total)
"""

import os
import requests
from openai import OpenAI

# Initialize the client (set OPENAI_API_KEY environment variable)
client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))

# Cloud types with descriptive prompts for accurate generation
cloud_prompts = {
    "cumulus": [
        "Photograph of cumulus clouds, big fluffy white cotton-ball shaped clouds with flat bottoms against bright blue sky, fair weather, realistic nature photography",
        "Beautiful cumulus clouds floating in a clear blue sky, puffy white clouds like cotton candy, sunny day, landscape photography",
        "Multiple cumulus clouds scattered across blue sky, white fluffy heap clouds, summer afternoon, photorealistic",
        "Single large cumulus cloud with defined edges, bright white puffy cloud, blue sky background, nature photo",
        "Cumulus clouds over green meadow, white fluffy fair-weather clouds, pastoral scene, realistic photography",
        "Towering cumulus clouds building on a summer day, white puffy clouds with gray shadows, blue sky",
        "Small cumulus clouds dotting a clear blue sky, cotton ball clouds, bright sunny day, wide angle photo",
        "Cumulus cloud formation, classic puffy white clouds with flat bases, vivid blue sky, HD photography",
        "Fair weather cumulus clouds at midday, brilliant white clouds against azure sky, nature landscape",
        "Cumulus clouds from below looking up, fluffy white cloud shapes, deep blue sky, outdoor photography"
    ],
    "stratus": [
        "Stratus clouds covering the sky like a gray blanket, uniform gray overcast layer, low clouds, moody weather photography",
        "Thick stratus cloud layer creating overcast sky, gray flat clouds, gloomy day, realistic photo",
        "Low stratus clouds hanging over landscape, gray uniform cloud cover, misty atmosphere, nature photography",
        "Stratus cloud deck at dawn, smooth gray layer clouds, soft diffused light, atmospheric photo",
        "Dense stratus covering entire sky, flat gray clouds, no visible sun, overcast day photography",
        "Stratus clouds with light drizzle, gray blanket of clouds, wet weather, moody landscape photo",
        "Morning stratus layer lifting, gray sheet-like clouds, subdued lighting, realistic weather photography",
        "Stratus nebulosus clouds, uniform gray overcast, featureless cloud layer, dreary day photo",
        "Low stratus clouds touching hilltops, gray fog-like layer, misty mountains, atmospheric landscape",
        "Thick stratus layer blocking sun, smooth gray cloud cover, diffused light, overcast photography"
    ],
    "cirrus": [
        "Cirrus clouds high in the sky, thin wispy white streaks like feathers, ice crystal clouds, blue sky, nature photography",
        "Delicate cirrus clouds at sunset, wispy mare's tail clouds, orange and pink sky, beautiful cloudscape",
        "High altitude cirrus clouds, thin curved wisps against deep blue sky, feathery ice clouds, HD photo",
        "Cirrus uncinus clouds with hooked ends, wispy white streaks, clear blue sky, atmospheric photography",
        "Scattered cirrus clouds across blue sky, thin feathery white wisps, fair weather, wide angle photo",
        "Cirrus fibratus clouds, straight thin white streaks high up, pale blue sky, realistic cloud photo",
        "Cirrus clouds at golden hour, wispy streaks catching sunlight, warm colors, beautiful sky photography",
        "High cirrus formation, delicate ice crystal clouds, thin white wisps, vivid blue background",
        "Cirrus clouds spreading across sky, mare's tails pattern, white feathery streaks, nature photo",
        "Single cirrus cloud streak, thin wispy white line, deep blue sky, minimalist cloud photography"
    ],
    "cumulonimbus": [
        "Massive cumulonimbus thunderstorm cloud, dark towering storm cloud with anvil top, dramatic sky, weather photography",
        "Cumulonimbus storm cloud approaching, tall dark thunderhead, lightning storm, dramatic landscape photo",
        "Towering cumulonimbus with classic anvil shape, dark gray storm cloud, threatening sky, HD photography",
        "Supercell cumulonimbus cloud, massive rotating thunderstorm, dramatic stormy sky, weather photo",
        "Cumulonimbus at sunset, towering storm cloud lit by orange light, dramatic cloudscape, nature photography",
        "Dark cumulonimbus with rain shaft, heavy precipitation falling, stormy atmosphere, weather photography",
        "Cumulonimbus incus with spreading anvil top, tall thunderstorm cloud, dramatic sky, realistic photo",
        "Multiple cumulonimbus towers on horizon, line of thunderstorms, dark brooding sky, landscape photo",
        "Cumulonimbus with mammatus underneath, dramatic bubble-like formations, stormy sky, weather photography",
        "Isolated cumulonimbus over plains, single tall storm cloud, contrast of light and dark, nature photo"
    ],
    "nimbostratus": [
        "Nimbostratus rain clouds, thick dark gray layer covering sky, steady rain falling, gloomy weather photography",
        "Heavy nimbostratus cloud deck, dark overcast with precipitation, rainy day, moody atmosphere photo",
        "Nimbostratus clouds producing steady rain, thick gray cloud layer, no visible sun, wet weather photo",
        "Dark nimbostratus covering entire sky, heavy rain clouds, somber lighting, atmospheric photography",
        "Nimbostratus with rain streaks visible, gray rain-bearing clouds, continuous precipitation, weather photo",
        "Thick nimbostratus layer at dusk, dark gray rain clouds, gloomy evening, moody landscape",
        "Nimbostratus producing snow, gray winter clouds, snowfall, cold weather photography",
        "Low dark nimbostratus clouds, heavy overcast, dreary rainy day, realistic weather photo",
        "Nimbostratus cloud deck with virga, rain evaporating before reaching ground, gray sky, atmospheric photo",
        "Continuous nimbostratus cover, dark formless rain clouds, steady precipitation, gloomy day photography"
    ],
    "altocumulus": [
        "Altocumulus clouds in rows, medium-level puffy white clouds in patterns, blue sky patches, nature photography",
        "Altocumulus mackerel sky, rippled pattern of white clouds, beautiful cloudscape, HD photo",
        "Altocumulus castellanus towers, medium height puffy clouds with turrets, blue sky, weather photography",
        "Altocumulus lenticularis lens-shaped clouds, smooth oval cloud formations, mountain wave clouds, nature photo",
        "Scattered altocumulus puffs, white cotton ball clouds at mid-level, partly cloudy sky, landscape photo",
        "Altocumulus at sunrise, golden light on rippled cloud pattern, warm colors, beautiful sky photography",
        "Altocumulus stratiformis layer, sheet of small puffy clouds, white and gray pattern, atmospheric photo",
        "Altocumulus floccus, ragged medium clouds, partly cloudy sky, realistic weather photography",
        "Rolling altocumulus waves, undulating cloud pattern, blue sky between, beautiful cloudscape photo",
        "Altocumulus with sun rays, medium clouds with crepuscular rays, dramatic lighting, nature photography"
    ],
    "stratocumulus": [
        "Stratocumulus clouds, low lumpy gray and white cloud layer, patches of blue sky, weather photography",
        "Stratocumulus rolls at sunset, orange light on wavy cloud layer, beautiful evening sky, landscape photo",
        "Low stratocumulus deck, bumpy gray cloud layer, overcast with breaks, realistic weather photo",
        "Stratocumulus undulatus, wavy low cloud pattern, gray and white, moody sky photography",
        "Stratocumulus breaking up, low puffy clouds with blue sky gaps, morning weather, nature photo",
        "Marine stratocumulus layer, low coastal clouds, gray and white pattern, atmospheric photography",
        "Stratocumulus at dawn, pink light on lumpy cloud layer, peaceful morning sky, landscape photo",
        "Thick stratocumulus cover, gray bumpy cloud layer, diffused light, overcast photography",
        "Stratocumulus cumulogenitus, low clouds forming from larger clouds, textured sky, weather photo",
        "Patchy stratocumulus, low white and gray cloud puffs, partly cloudy, realistic sky photography"
    ],
    "cirrostratus": [
        "Cirrostratus clouds creating sun halo, thin ice crystal layer, 22 degree halo around sun, atmospheric photography",
        "Milky cirrostratus veil, thin high clouds making sky hazy, diffused sunlight, nature photo",
        "Cirrostratus with moon halo, thin ice clouds at night, glowing ring around moon, night sky photo",
        "Thin cirrostratus layer, high wispy sheet clouds, pale blue sky, subtle cloud photography",
        "Cirrostratus nebulosus, uniform thin veil of clouds, whitish sky, atmospheric weather photo",
        "Cirrostratus fibratus, thin streaky high clouds, sun visible through, hazy sky photography",
        "Cirrostratus at sunset, thin ice clouds glowing orange and pink, beautiful evening sky, nature photo",
        "High cirrostratus sheet, milky white sky, sun barely visible, overcast thin clouds, weather photo",
        "Cirrostratus with optical phenomena, sun dogs and halo, ice crystal clouds, atmospheric photography",
        "Approaching cirrostratus, thin cloud sheet advancing, changing weather sign, realistic sky photo"
    ],
    "cirrocumulus": [
        "Cirrocumulus clouds in rippled pattern, tiny white puffs high in sky, fish scale pattern, nature photography",
        "Cirrocumulus mackerel sky, small high cloud ripples, beautiful pattern, blue sky background, HD photo",
        "Delicate cirrocumulus formation, tiny ice crystal cloudlets, intricate pattern, atmospheric photography",
        "Cirrocumulus at sunrise, small cloud ripples catching golden light, beautiful morning sky, landscape photo",
        "High cirrocumulus layer, small white cloud puffs in rows, deep blue sky, weather photography",
        "Cirrocumulus stratiformis, sheet of tiny cloud elements, rippled pattern, nature sky photo",
        "Cirrocumulus with clear sky, scattered small high clouds, bright blue background, realistic photo",
        "Cirrocumulus undulatus, wavy pattern of tiny clouds, beautiful high cloudscape, atmospheric photo",
        "Cirrocumulus at dusk, small clouds glowing pink and orange, evening sky, nature photography",
        "Extensive cirrocumulus field, fish scale cloud pattern across sky, stunning cloudscape, HD photography"
    ]
}

def generate_and_save_image(prompt, filepath):
    """Generate an image using DALL-E and save it to the specified path."""
    try:
        print(f"  Generating: {os.path.basename(filepath)}...")
        
        response = client.images.generate(
            model="dall-e-3",
            prompt=prompt,
            size="1024x1024",
            quality="standard",
            n=1,
        )
        
        image_url = response.data[0].url
        
        # Download and save the image
        img_response = requests.get(image_url)
        if img_response.status_code == 200:
            with open(filepath, 'wb') as f:
                f.write(img_response.content)
            print(f"  ✓ Saved: {os.path.basename(filepath)}")
            return True
        else:
            print(f"  ✗ Failed to download: {os.path.basename(filepath)}")
            return False
            
    except Exception as e:
        print(f"  ✗ Error generating {os.path.basename(filepath)}: {e}")
        return False

def main():
    # Create images directory
    images_dir = os.path.join(os.path.dirname(__file__), "images")
    os.makedirs(images_dir, exist_ok=True)
    
    print("☁️  Cloud Image Generator")
    print("=" * 50)
    print(f"Generating 10 images for each of 9 cloud types...")
    print(f"Saving to: {images_dir}")
    print("=" * 50)
    print()
    
    total_generated = 0
    total_failed = 0
    
    for cloud_type, prompts in cloud_prompts.items():
        print(f"\n🌤️  Generating {cloud_type} clouds...")
        
        for i, prompt in enumerate(prompts, 1):
            filepath = os.path.join(images_dir, f"{cloud_type}-{i}.png")
            
            # Skip if already exists
            if os.path.exists(filepath):
                print(f"  ⏭️  Skipping {cloud_type}-{i}.png (already exists)")
                total_generated += 1
                continue
            
            if generate_and_save_image(prompt, filepath):
                total_generated += 1
            else:
                total_failed += 1
    
    print()
    print("=" * 50)
    print(f"✅ Complete! Generated {total_generated} images")
    if total_failed > 0:
        print(f"❌ Failed: {total_failed} images")
    print(f"📁 Images saved to: {images_dir}")

if __name__ == "__main__":
    main()


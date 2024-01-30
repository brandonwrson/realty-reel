import os
from openai import OpenAI

def get_openai_client():
    return OpenAI(api_key=os.environ.get('OPENAI_API_KEY'))

def generate_completion(model, prompt):
    client = get_openai_client()
    response = client.chat.completions.create(
        model="gpt-4-vision-preview",
        messages=[
            {
            "role": "user",
            "content": [
                {"type": "text", "text": "What’s in this image?"},
                {
                "type": "image_url",
                "image_url": {
                    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Gfp-wisconsin-madison-the-nature-boardwalk.jpg/2560px-Gfp-wisconsin-madison-the-nature-boardwalk.jpg",
                },
                },
            ],
            }
        ],
        max_tokens=300,
    )
    print(response.choices[0])

    return "hi"
    
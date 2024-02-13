import os
from openai import OpenAI

def get_openai_client():
    return OpenAI(api_key=os.environ.get('OPENAI_API_KEY'))

def generate_completion(url):
    client = get_openai_client()
    response = client.chat.completions.create(
        model="gpt-4-vision-preview",
        messages=[
            {
            "role": "user",
            "content": [
                {"type": "text", "text": "Can you imagine you are a realtor. Come up with a short description image that focuses on the aspects that are not decorations that is less than 6 seconds to read aloud."},
                {
                "type": "image_url",
                "image_url": {
                    "url": url,
                },
                },
            ],
            }
        ],
        max_tokens=300,
    )
    return response.choices[0]
    
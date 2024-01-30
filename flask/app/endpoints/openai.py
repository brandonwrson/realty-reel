from flask_restx import Resource
from app.controllers.openai_controller import generate_completion
from flask import request


from app.namespaces import openai_ns
@openai_ns.route('/generate_poem')
class GeneratePoemResource(Resource):
    def get(self):
        # data = request.json
        # prompt = data.get('prompt', '')
        prompt = 'Can you write a script that will upload an image to gpt-vision and get a text response back based on what the image is.'
        model = 'gpt-4-turbo-preview' 

        # Use the OpenAI controller to get the completion
        poem = generate_completion(model, prompt)
        print("poem is ", poem)
        # Return the poem
        return {'poem': "poem"}, 200

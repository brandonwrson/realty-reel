# Realty Reel
Welcome to Realty Reel! Capstone project for CS189a team 2

## Prior to submitting a PR
Run the following git commands in order to synchronize your branch with the most recent main. \
\
`git checkout main` \
`git pull origin main` \
`git checkout [your-branch]` \
`git rebase -i main` \
\
Leave the top commit as is and change all pick to squash. Exit with `:wq!` \
Exit the next screen with another `:wq!` \
If there are merge conflicts, resolve them. Then push to your branch with the following: \
\
`git push origin [your-branch] -fu` \
\
Then feel free to submit a PR with the squashed commmits.

## Backend ReadMe
Go [here](flask) to learn about running the backend locally

## Frontend ReadMe
Go [here](frontend) to learn about running the frontend locally

## Configuring Environment Variables
Copy the sample environment variable file while in the top level directory\
`cp .env.sample .env` \
\
Then copy in the client secret and client id into the .env file instead of the placeholders


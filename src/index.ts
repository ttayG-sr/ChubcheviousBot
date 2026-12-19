import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say (`<@${event.user}> Welcome to the Chubchevious Slack channel! This is place where we can talk about projects, fails(explosions), sucesses, food, and anything that comes to mind!`);
        }
    });

    app.message(/^(eat|food).*/, async ({ message, say }) => {
        if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
        )
        await say(`<@${message.user}> I LOVE FOOD! What's your favorite food?`);
  
    });

    app.command('/dance', async ({ command, ack, respond }) => {
  await ack();

  const gifURL = 'https://media.giphy.com/media/ppSjX2iP9Ec1ExJRsV/giphy.gif';

  await respond({
    blocks: [
      {
        type: 'image',
        image_url: gifURL,
        alt_text: 'Dancing GIF',
      },
        ],
        });
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('You Slack bot is running!');
})();
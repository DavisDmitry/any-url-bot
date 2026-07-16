# Any URL Bot

[The bot](https://t.me/any_url_bot) helps to open links in Telegram WebApp mode

Runs on [Telegram's serverless platform](https://core.telegram.org/bots/serverless) via the `tgcloud` CLI.

## Development

```sh
bun install
npx tgcloud login   # link this project to a bot
npx tgcloud push    # deploy
```

See [AGENTS.md](AGENTS.md) for project layout and the SDK reference.

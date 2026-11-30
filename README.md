# Sable Discord Gateway

A small Discord gateway bot for Cinder and Crown LLC. It listens on configured channels and forwards each message to a Base44 listener.

Tokens, listener URLs, and secrets are supplied at runtime through environment variables. They are not stored in this repository.

`package.json` describes this project as: "Sable + Fox Discord Gateway Bot — forwards messages to Base44."

This README does not claim the bot is running in production.

## Run

```bash
npm start
```

Requires Node.js and these environment variables:

- `DISCORD_BOT_TOKEN`
- `SABLE_LISTENER_URL`
- `SABLE_SECRET`

## License

Licensed under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE). The name Sable and related branding are trademarks of Cinder and Crown LLC. See [TRADEMARKS.md](TRADEMARKS.md).

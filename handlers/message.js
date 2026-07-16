// handlers/message.js — runs on each `message` update. The file name is the
// Telegram update type; the platform calls the default export with the matching
// payload (here, a Message). The full update is available as `ctx.update`.

import { api, BotApiError } from 'sdk'

const START_TEXT = 'Send me an HTTPS URL'
const INVALID_URL_TEXT = 'The URL you sent is invalid'
const INTERNAL_ERROR_TEXT = 'Internal error.'

export default async function (message) {
  const text = message.text
  if (text === undefined) return

  if (isStartCommand(text)) {
    await api.sendMessage({ chat_id: message.chat.id, text: START_TEXT })
    return
  }

  try {
    await api.sendMessage({
      chat_id: message.chat.id,
      text,
      reply_markup: {
        inline_keyboard: [[{ text: 'WebApp', web_app: { url: makeURL(text) } }]]
      }
    })
  } catch (err) {
    if (
      err instanceof BotApiError &&
      /inline keyboard button Web App URL '.+' is invalid: .+/.test(err.description)
    ) {
      await api.sendMessage({ chat_id: message.chat.id, text: INVALID_URL_TEXT })
      return
    }
    console.error(err)
    await api.sendMessage({ chat_id: message.chat.id, text: INTERNAL_ERROR_TEXT })
    throw err
  }
}

function isStartCommand(text) {
  return /^\/start(@\S+)?(\s|$)/.test(text)
}

function makeURL(url) {
  url = url.replace('http://', 'https://')
  if (!url.startsWith('https://')) {
    url = `https://${url}`
  }
  return url
}

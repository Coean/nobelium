import { NotionAPI } from 'notion-client'

const { NOTION_ACCESS_TOKEN } = process.env

export const notionGotOptions = {
  headers: {
    'user-agent': 'Nobelium/1.3.0 (+https://nobelium.js.org)'
  }
}

function normalizeRecordMap (recordMap) {
  for (const table of Object.values(recordMap || {})) {
    if (!table || typeof table !== 'object' || Array.isArray(table)) continue
    for (const record of Object.values(table)) {
      const wrappedValue = record?.value
      if (
        wrappedValue &&
        typeof wrappedValue === 'object' &&
        'role' in wrappedValue &&
        'value' in wrappedValue &&
        wrappedValue.value &&
        typeof wrappedValue.value === 'object'
      ) {
        record.role = wrappedValue.role
        record.value = wrappedValue.value
      }
    }
  }
}

class NobeliumNotionAPI extends NotionAPI {
  async fetch (options) {
    const response = await super.fetch(options)
    normalizeRecordMap(response?.recordMap)
    normalizeRecordMap(response?.recordMapWithRoles)
    return response
  }
}

const client = new NobeliumNotionAPI({ authToken: NOTION_ACCESS_TOKEN })

export default client

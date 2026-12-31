import api, { notionGotOptions } from '@/lib/server/notion-api'

export async function getPostBlocks (id) {
  const pageBlock = await api.getPage(id, { gotOptions: notionGotOptions })
  return pageBlock
}

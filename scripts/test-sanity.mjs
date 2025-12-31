import { createClient } from '@sanity/client'

const client = createClient({
    projectId: 'smaq0q8m',
    dataset: 'production',
    useCdn: false,
    apiVersion: '2024-01-01',
})

async function testFetch() {
    try {
        const docs = await client.fetch(`*[][0..19]{_id, _type, title, name, "slug": slug.current}`)
        console.log("Docs:", docs)
    } catch (error) {
        console.error("Fetch failed:", error.message)
    }
}

testFetch()

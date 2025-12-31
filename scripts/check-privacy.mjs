const url = "https://smaq0q8m.api.sanity.io/v2024-01-01/data/query/production?query=*[_type=='post']";

async function check() {
    const res = await fetch(url);
    console.log("Status:", res.status);
    const json = await res.json();
    console.log("Body:", JSON.stringify(json, null, 2));
}

check();

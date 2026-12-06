const superagent = require('superagent');

async function createObject() {
    const newObj = {
        name: "Apple MacBook Pro 16",
        data: {
            year: 2019,
            price: 1849.99,
            "CPU model": "Intel Core i9",
            "Hard disk size": "1 TB"
        }
    };

    const res = await superagent
        .post('https://api.restful-api.dev/objects')
        .set('Content-Type', 'application/json')
        .send(newObj);

    expect(res.status).toBe(200);

    return res.body.id;
}

module.exports = { createObject };

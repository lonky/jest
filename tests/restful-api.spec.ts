import superagent from 'superagent';
const { createObject } = require('../fixtures/object.fixture');


describe('RESTful API', () => {
    it('GET: Should return 200 for objects list', async () => {
        const res = await superagent.get('https://api.restful-api.dev/objects');

        expect(res.status).toBe(200);
        expect(res.body[0].id).toBeTruthy();
        expect(res.body[0].name).toBeTruthy();
    });

    it('GET: Should return 200 for object 1', async () => {
        const res = await superagent.get('https://api.restful-api.dev/objects/1');

        expect(res.status).toBe(200);
        expect(res.body.id).toBe("1");
        expect(res.body.name).toBeTruthy();
    });

    it('POST: Create new object', async () => {
        const newObj = { 
            "name": "Apple MacBook Pro 16",
            "data": {
                "year": 2019,
                "price": 1849.99,
                "CPU model": "Intel Core i9",
                "Hard disk size": "1 TB"
            }
        }
        const res = await superagent.post('https://api.restful-api.dev/objects')
            .set('content-type', 'Application/json')
            .send(newObj);

        expect(res.status).toBe(200);
        expect(res.body.name).toBe(newObj.name);
        expect(res.body.data).toEqual(newObj.data);
        expect(res.body.createdAt).toBeTruthy();
    });

    it('PUT: Update object', async () => {
        const new_object_id = await createObject();

        const updObj = { 
            "name": "Test Name",
            "data": {
                "year": 2000,
                "price": 101,
                "CPU model": "Test CPU",
                "Hard disk size": "1 Gb"
            }
        }
        const res = await superagent.put(`https://api.restful-api.dev/objects/${new_object_id}`)
            .set('content-type', 'Application/json')
            .send(updObj);

        expect(res.status).toBe(200);
        expect(res.body.name).toBe(updObj.name);
        expect(res.body.data).toEqual(updObj.data);
        expect(res.body.updatedAt).toBeTruthy();
    });

    it('PATCH: Update object name', async () => {
        const new_object_id = await createObject();

        const updObj = { 
            "name": "Test Name"
        }
        const res = await superagent.patch(`https://api.restful-api.dev/objects/${new_object_id}`)
            .set('content-type', 'Application/json')
            .send(updObj);

        expect(res.status).toBe(200);
        expect(res.body.name).toBe(updObj.name);
        expect(res.body.updatedAt).toBeTruthy();
    });

    it('DELETE: Delete object', async () => {
        const new_object_id = await createObject();

        const res = await superagent.delete(`https://api.restful-api.dev/objects/${new_object_id}`);

        expect(res.status).toBe(200);
    });
});

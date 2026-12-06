import superagent from 'superagent';

describe('Users API', () => {
    it.skip('Should return 200 for users list', async () => {
        const res = await superagent.get('https://reqres.in/api/users');

        expect(res.status).toBe(200);
    });

    it.skip('Should return user with id 2', async () => {
        const res = await superagent.get('https://reqres.in/api/users/2');

        expect(res.status).toBe(200);
        expect(res.body.data.id).toBe(2);
        expect(res.body.data.email).toBeTruthy();
    });

    it.skip('Should return 404 for missing user', async () => {
        try {
            const res = await superagent.get('https://reqres.in/api/users/999999');
            throw new Error('expected 404 but request finished successfully');
        } catch(err: any) {
            expect(err.status).toBe(404);
        }
    });

        it.skip('Should return user with id 5', async () => {
            const expectedUser = { 
                id: 5,
                email: "charles.morris@reqres.in",
                first_name: "Charles",
                last_name: "Morris",
                avatar: "https://reqres.in/img/faces/5-image.jpg"
            }
            const res = await superagent.get('https://reqres.in/api/users/5');

            expect(res.status).toBe(200);
            expect(res.body.data.id).toBe(5);
            expect(res.body.data.email).toBeTruthy();
            expect(res.body.data).toEqual(expectedUser);
    });

        it.skip('POST: Create new user', async () => {
            const newUser = { 
                name: "morph",
                job: "lead"
            }
            const res = await superagent.post('https://reqres.in/api/users').set('content-type', 'Application/json').send(newUser);

            expect(res.status).toBe(201);
            expect(res.body.name).toBe(newUser.name);
            expect(res.body.job).toBe(newUser.job);
            expect(res.body.id).toBeTruthy();
            expect(res.body.createdAt).toBeTruthy();
    });

    it('PUT: Update user data', async () => {
            const updatedUser = { 
                name: "yan",
                job: "qa"
            }
            const res = await superagent.put('https://reqres.in/api/users/2').set('content-type', 'Application/json').send(updatedUser);

            expect(res.status).toBe(200);
            expect(res.body.name).toBe(updatedUser.name);
            expect(res.body.job).toBe(updatedUser.job);
            expect(res.body.updatedAt).toBeTruthy();
    });
});
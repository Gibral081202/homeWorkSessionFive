const request = require('supertest');
const { expect } = require('chai');
const Ajv = require('ajv');

const ajv = new Ajv();

const getUserSchema = require('../schema/get-user-schema.json');
const postUserSchema = require('../schema/post-user-schema.json');

const API_URL = 'https://reqres.in';
const API_KEY = 'reqres_07edeb27d442415fa7c46ca0e7539a62'; 

describe('API Automation using Mocha - Digital Skola', () => {

  it('GET /api/users/2 - Should return user details and match JSON schema', async () => {
    const response = await request(API_URL)
      .get('/api/users/2')
      .set('x-api-key', API_KEY);

    if (response.status !== 200) {
        console.log('--- ERROR LOG GET ---');
        console.log('Status:', response.status);
        console.log('Body:', response.body);
    }

    expect(response.status).to.equal(200);

    const validate = ajv.compile(getUserSchema);
    const isValid = validate(response.body);
    
    if (!isValid) console.log(validate.errors);
    expect(isValid).to.be.true;
  });

  it('POST /api/users - Should create a new user and match JSON schema', async () => {
    const payload = {
      name: 'Gibral',
      job: 'Software Developer'
    };

    const response = await request(API_URL)
      .post('/api/users')
      .set('x-api-key', API_KEY) // Perubahan ada di baris ini
      .send(payload);

    if (response.status !== 201) {
        console.log('--- ERROR LOG POST ---');
        console.log('Status:', response.status);
        console.log('Body:', response.body);
    }

    expect(response.status).to.equal(201);

    const validate = ajv.compile(postUserSchema);
    const isValid = validate(response.body);

    if (!isValid) console.log(validate.errors);
    expect(isValid).to.be.true;
  });

});
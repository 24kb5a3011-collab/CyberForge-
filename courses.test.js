const request = require("supertest");
const app = require("../testApp");

describe("Courses API", ()=>{
  it("should fetch all courses", async ()=>{
    const res = await request(app).get("/api/courses");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
  it("should block unauthorized course creation", async ()=>{
    const res = await request(app).post("/api/admin/courses").send({title:"Test",description:"Unauthorized"});
    expect(res.statusCode).toBe(401);
  });
});

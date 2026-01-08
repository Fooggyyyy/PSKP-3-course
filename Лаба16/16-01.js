const http = require('http');
const { graphql } = require('graphql');
const schema = require('./schema');
const sql = require('mssql');

const pool = new sql.ConnectionPool({
    server: 'localhost',
    database: 'HPO',
    user: 'myuser',                     
    password: '123',      
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
});

pool.connect();

function getBody(req) {
  return new Promise(resolve => {
    let data = '';
    req.on('data', c => data += c);
    req.on('end', () => resolve(JSON.parse(data)));
  });
}

http.createServer(async (req, res) => {

  if (req.method === 'POST' && req.url === '/graphql') {
    const body = await getBody(req);

    const result = await graphql({
      schema,
      source: body.query,
      variableValues: body.variables,
      contextValue: { pool }
    });

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result));
    return;
  }

  res.writeHead(404);
  res.end('Not found');

}).listen(3000, () =>
  console.log('GraphQL server on http://localhost:3000/graphql')
);

/*
//query
{
  "query": "query { getFaculties { FACULTY FACULTY_NAME } }"
}

{
  "query": "query ($f: String) { getFaculties(faculty: $f) { FACULTY FACULTY_NAME } }",
  "variables": {
    "f": "FIT"
  }
}

{
  "query": "query { getTeachers { TEACHER TEACHER_NAME PULPIT } }"
}

{
  "query": "query ($t: String) { getTeachers(teacher: $t) { TEACHER TEACHER_NAME PULPIT } }",
  "variables": {
    "t": "T001"
  }
}

{
  "query": "query { getPulpits { PULPIT PULPIT_NAME FACULTY } }"
}

{
  "query": "query ($p: String) { getPulpits(pulpit: $p) { PULPIT PULPIT_NAME FACULTY } }",
  "variables": {
    "p": "ISiT"
  }
}

{
  "query": "query { getSubjects { SUBJECT SUBJECT_NAME PULPIT } }"
}

{
  "query": "query ($s: String) { getSubjects(subject: $s) { SUBJECT SUBJECT_NAME PULPIT } }",
  "variables": {
    "s": "S001"
  }
}

{
  "query": "query ($f: String) { getTeachersByFaculty(faculty: $f) { TEACHER TEACHER_NAME PULPIT } }",
  "variables": {
    "f": "FIT"
  }
}

{
  "query": "query ($f: String) { getSubjectsByFaculties(faculty: $f) { SUBJECT SUBJECT_NAME PULPIT } }",
  "variables": {
    "f": "FIT"
  }
}
//mutation

{
  "query": "mutation ($f: String, $n: String) { setFaculty(faculty: $f, faculty_name: $n) { FACULTY FACULTY_NAME } }",
  "variables": {
    "f": "FIT",
    "n": "Факультет информационных технологий"
  }
}

{
  "query": "mutation ($f: String) { delFaculty(faculty: $f) }",
  "variables": {
    "f": "FIT"
  }
}

{
  "query": "mutation ($t: String) { delTeacher(teacher: $t) }",
  "variables": {
    "t": "T001"
  }
}

{
  "query": "mutation ($p: String, $n: String, $f: String) { setPulpit(pulpit: $p, pulpit_name: $n, faculty: $f) { PULPIT PULPIT_NAME FACULTY } }",
  "variables": {
    "p": "ISiT",
    "n": "Кафедра информатики",
    "f": "FIT"
  }
}

{
  "query": "mutation ($p: String) { delPulpit(pulpit: $p) }",
  "variables": {
    "p": "ISiT"
  }
}

{
  "query": "mutation ($s: String, $n: String, $p: String) { setSubject(subject: $s, subject_name: $n, pulpit: $p) { SUBJECT SUBJECT_NAME PULPIT } }",
  "variables": {
    "s": "S001",
    "n": "Базы данных",
    "p": "ISiT"
  }
}

{
  "query": "mutation ($s: String) { delSubject(subject: $s) }",
  "variables": {
    "s": "S001"
  }
}

*/

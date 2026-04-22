const express = require("express");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("./Chinook_Sqlite.sqlite");
const app = express();
app.use(express.json());
// Test route: list all tables in the database
app.get('/tables', (req, res) => {
    const stmt = db.prepare(
        "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"
    );
    res.json(stmt.all());
});
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});

app.get('/artists', (req, res) => {
    const stmt = db.prepare(
        "SELECT * FROM Artist"
    );
    res.json(stmt.all());
});  

app.get('/artists/:id/albums', (req, res) => {
    const stmt = db.prepare(
        "SELECT * FROM Artist  WHERE ArtistId = ? "
    ); 
    const albums = stmt.all(req.params.id);
    res.json(albums);
}); 


app.get('/tracks/long', (req, res) => {
    const stmt = db.prepare(
        "SELECT  * FROM Album INNER JOIN Album ON Track.AlbumID = Album.AlbumId WHERE Track.Milliseconds > 300000"
    );
    res.json(stmt.all());
}); 





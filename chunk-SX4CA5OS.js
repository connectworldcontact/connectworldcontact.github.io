function n(r){return`${r.from}..${r.to}`}function t(r){let e=/^(\d{4}-\d{2}-\d{2})\.\.(\d{4}-\d{2}-\d{2})$/.exec(r??"");return e&&e[1]<=e[2]?{from:e[1],to:e[2]}:null}export{n as a,t as b};

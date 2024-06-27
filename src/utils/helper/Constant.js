const tokens = localStorage.getItem('tokens');
const token_obj = JSON.parse(tokens);
// const Authorization_header() = {headers: { Authorization: `Bearer ${token_obj.accessToken}`}};

function Authorization_header(){
    const tokens = localStorage.getItem('tokens');
    const token_obj = JSON.parse(tokens);
    return (
        { headers: { Authorization: `Bearer ${token_obj?.accessToken}` } }
    )
}

export { Authorization_header,token_obj};

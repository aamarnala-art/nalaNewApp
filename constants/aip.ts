const baseURL = "http://localhost:8000";

export const login_api = async (body) => {
  const route = "/login";
  return await fetchApi(route, "POST", body);
};

export const getAllProducts=async() =>{
  const route="/getAllProducts";
return await fetchApi(route,"POST",null);
};


export const isLive = async () => {
  const url = '/';
  return await fetchApi(url, "GET");
};


const fetchApi = async (url, method, body) => {
  const fullUrl = baseURL + url;

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };
  if (body) {
    const bodyStr = JSON.stringify(body);
    params.body = bodyStr;
  }
  params.method = method || 'GET';

  return await fetch(fullUrl, params)
    .then(res => res.json())
    .catch(e => console.log('fetch error: ', e));
};
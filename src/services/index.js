const BASE_URL = 'http://localhost:3333'

export const createUser = async data => {
  const res = await fetch(`${BASE_URL}/create/user`, {
    body: JSON.stringify(data),
    headers: { 'content-type': 'application/json' },
    method: 'POST'
  })

  return await res.json()
}

export const authenticate = async data => {
  const res = await fetch(`${BASE_URL}/login`, {
    body: JSON.stringify(data),
    headers: { 'content-type': 'application/json' },
    method: 'POST'
  })

  return await res.json()
}

export const createBusinnessRule = async data => {
  const res = await fetch(`${BASE_URL}/create/rule`, {
    body: JSON.stringify(data),
    headers: { 'content-type': 'application/json' },
    method: 'POST'
  })

  return res
}

export const getBusinessRules = async () => {
  const res = await fetch(`${BASE_URL}/rules`);
  return await res.json();
};

export const getFixedTimeValue = async () => {
  const res = await fetch(`${BASE_URL}/fixedtimevalue`, {
    method: 'GET'
  })

  return await res.json()
}

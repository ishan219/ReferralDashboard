import Cookies from "js-cookie";

const BASE_URL = "https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api";

export async function loginUser(email, password) {
  const response = await fetch(`${BASE_URL}/auth/signin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await response.json();

  return {
    ok: response.ok,
    data,
  };
}

export async function getReferrals(search = "", sort = "desc") {
  const token = Cookies.get("jwt_token");

  const response = await fetch(
    `${BASE_URL}/referrals?search=${search}&sort=${sort}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = await response.json();

  return {
    ok: response.ok,
    data,
  };
}

export { BASE_URL };

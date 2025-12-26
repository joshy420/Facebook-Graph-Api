window.fbAsyncInit = function () {
  FB.init({
    appId: 'YOUR_API_KEY_HERE',
    cookie: true,
    xfbml: true,
    version: 'v19.0'
  });

  FB.getLoginStatus(function (response) {
    statusChangeCallback(response);
  });
};

function statusChangeCallback(response) {
  if (response.status === 'connected') {
    document.getElementById('status').innerText = 'Logged in';
    fetchUserData();
  } else {
    document.getElementById('status').innerText = 'Not logged in';
  }
}

function login() {
  FB.login(function (response) {
    if (response.authResponse) {
      fetchUserData();
    }
  }, { scope: 'public_profile,email' });
}

function fetchUserData() {
  FB.api('/me', { fields: 'name,email,picture' }, function (response) {
    document.getElementById('userData').innerHTML = `
      <p><strong>Name:</strong> ${response.name}</p>
      <p><strong>Email:</strong> ${response.email}</p>
      <img src="${response.picture.data.url}" />
    `;
  });
}

function logout() {
  FB.logout(function () {
    document.getElementById('status').innerText = 'Logged out';
    document.getElementById('userData').innerHTML = '';
  });
}

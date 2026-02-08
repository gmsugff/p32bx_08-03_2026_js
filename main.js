function User(name, age) {
  let user = {
    name: name,
    age: age,
    pass: "675689",
    login: "m",
  };
  return user;
}

function User_reg(name, age) {
  this.name = name;
  this.age = age;
}

function Reg() {
  return {
    login: prompt("Login"),
    mail: prompt("Mail"),
    pass: prompt("Pass:"),
  };
}

function auto_req(log, pass) {
  for (let i = 0; i < 3; ++i) {
    let auto_req_pass = prompt("Password:");
    let auto_req_log = prompt("Login:");
    if (auto_req_log == log && auto_req_pass == pass) return true;
    else alert("Error");
  }
  return false;
}

function res_user(obj_user) {
  for (let key in obj_user) {
    alert(obj_user[key]);
  }
}

function main() {
  let reg_u = Reg();

  let user = {
    name: "",
    age: Namber(""),
    pass: reg_u.pass,
    login: reg_u.login,
    mail: reg_u.mail,
    sizes: {
      width: 182,
      height: 200,
    },
  };
  let clone = Object.assign({}, user);
  alert(user.sizes === clone.sizes);
  if (clone == user) alert("Yes");
  else alert("No");
  if (auto_req(user.login, user.pass)) {
    alert("Access");
    let userTmp = new User_reg(prompt("Name ?:"), Number(prompt("Age ?:")));
    user.name = userTmp.name;
    user.age = userTmp.age;
  } else alert("Error log or reg");
  console.log(user);
  res_user(user);
}

main();

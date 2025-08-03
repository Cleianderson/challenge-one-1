//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

const friends = [];

function adicionarAmigo() {
  const friendInput = document.getElementById("amigo");
  const friend = friendInput.value;

  if (friend.length == 0) {
    alert("Por favor, insira um nome.");
  } else {
    friends.push(friend);
    friendInput.value = "";

    showFriendsList();
  }
}

function showFriendsList() {
  const list = document.getElementById("listaAmigos");
  list.innerHTML = "";

  for (let friend of friends) {
    const friendLIElement = document.createElement("li");
    friendLIElement.textContent = friend;

    list.appendChild(friendLIElement);
  }
}

function sortearAmigo() {
  if (friends.length > 0) {
    const randomIndex = Math.floor(friends.length * Math.random());

    document.getElementById(
      "resultado"
    ).innerHTML = `O seu amigo secreto é ${friends[randomIndex]}`;
  }
}

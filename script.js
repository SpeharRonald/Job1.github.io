// Текущий DOM-узел
let currentNode = document.body;


// Подсветка активного элемента
function highlightNode(node) {

    document.querySelectorAll(".active-node").forEach(el => {
        el.classList.remove("active-node");
    });

    node.classList.add("active-node");
}


// Основная функция отображения узла
function showNode(node, nextCallback, backCallback) {

    highlightNode(node);

    let nodeInfo = node.tagName;

    if (
        node.children.length === 0 &&
        node.textContent.trim() !== ""
    ) {
        nodeInfo += " : " + node.textContent.trim();
    }
    let message = // Сообщение пользователю
        `Текущий узел:\n${nodeInfo}\n\n`;

// Первый узел
    if (node === document.body) {

        message +=
            "OK → перейти к следующему узлу\n" +
            "Отмена → завершить работу";

    }
// Остальные узлы
    else {

        message +=
            "OK → следующий узел\n" +
            "Отмена → предыдущий узел";
    }


    const answer = confirm(message);
    if (answer) {
        nextCallback(node);
    } else {

        if (node === document.body) {

            alert("Работа завершена");
            return;
        }

        backCallback(node);
    }
}
// Переход вперед по DOM
function nextNode(node) {

// Дочерний элемент
    if (node.firstElementChild) {

        currentNode = node.firstElementChild;

    }
// Следующий соседний элемент
    else if (node.nextElementSibling) {

        currentNode = node.nextElementSibling;

    }
// Поиск следующего элемента выше
    else {

        let parent = node.parentElement;

        while (parent && !parent.nextElementSibling) {
            parent = parent.parentElement;
        }

        if (parent) {

            currentNode = parent.nextElementSibling;

        } else {

            alert("Конец DOM дерева");
            return;
        }
    }

    showNode(currentNode, nextNode, previousNode);
}


// Переход назад по DOM
function previousNode(node) {

// Предыдущий соседний элемент
    if (node.previousElementSibling) {

        currentNode = node.previousElementSibling;

        // Переход к самому глубокому дочернему узлу
        while (currentNode.lastElementChild) {
            currentNode = currentNode.lastElementChild;
        }

    }
// Возврат к родителю
    else if (node.parentElement) {

        currentNode = node.parentElement;

    } else {

        alert("Начало DOM дерева");
        return;
    }

    showNode(currentNode, nextNode, previousNode);
}
showNode(currentNode, nextNode, previousNode);
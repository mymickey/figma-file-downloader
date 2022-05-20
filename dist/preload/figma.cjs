"use strict";
const { ipcRenderer } = require("electron");
const eventName = "figma-page-msg";
const dispatchToFigma = "dispatch-to-figma";
window.onload = function() {
};
ipcRenderer.on(dispatchToFigma, onWebviewEvent);
function onWebviewEvent(event, msg) {
  console.log(`onWebviewEvent ${msg.actionId} ${JSON.stringify(msg)}`);
  switch (msg.actionId) {
    case "fetchFileByFolderId":
      fetchFileByFolderId(msg.body.id);
      break;
    case "fetchRencet":
      fetchRencet();
      break;
    case "fetchUserState":
      fetchUserState();
      break;
  }
}
function sendErr(actionId, reason) {
  ipcRenderer.sendSync(eventName, { err: reason, actionId });
}
function fetchRencet() {
  const actionId = "recentFile";
  fetch("https://www.figma.com/api/recent_files").then((r) => {
    return r.json();
  }).then((result) => {
    const ok = ipcRenderer.sendSync(eventName, { body: result, actionId });
    console.log(`${actionId} result:${ok} data:${result}`);
  }).catch((err) => {
    sendErr(actionId, err.message);
  });
}
function fetchUserState() {
  const actionId = "userState";
  return fetch("https://www.figma.com/api/user/state").then((r) => {
    return r.json();
  }).then((result) => {
    const ok = ipcRenderer.sendSync(eventName, { body: result, actionId });
    console.log(`${actionId} result:${ok} data:${result}`);
    return result;
  });
}
function fetchFileByFolderId(folderId) {
  const actionId = "fileByFilderId";
  return fetch(`https://www.figma.com/api/folders/${folderId}/files`).then((r) => {
    return r.json();
  }).then((result) => {
    const ok = ipcRenderer.sendSync(eventName, { body: result, actionId });
    console.log(`${actionId} result:${ok} data:${result}`);
    return result;
  }).catch((err) => {
    sendErr(actionId, err.message);
  });
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlnbWEuY2pzIiwic291cmNlcyI6WyIuLi8uLi9wYWNrYWdlcy9wcmVsb2FkL2ZpZ21hLnRzIl0sInNvdXJjZXNDb250ZW50IjpbImNvbnN0IHsgaXBjUmVuZGVyZXIgfSA9IHJlcXVpcmUoJ2VsZWN0cm9uJylcbmNvbnN0IGV2ZW50TmFtZSA9ICdmaWdtYS1wYWdlLW1zZydcbmNvbnN0IGRpc3BhdGNoVG9GaWdtYSA9ICdkaXNwYXRjaC10by1maWdtYScvLyDkuLvov5vnqIvkuK13ZWLpobXpnaLlj5HpgIHnmoTmlbDmja4g55So5LqO55u05o6l5Lit6L2s5YiwIGZpZ21hIOWumOaWuemhtemdouS4rVxud2luZG93Lm9ubG9hZCA9IGZ1bmN0aW9uICgpIHtcbn1cbmlwY1JlbmRlcmVyLm9uKGRpc3BhdGNoVG9GaWdtYSwgb25XZWJ2aWV3RXZlbnQpXG5mdW5jdGlvbiBvbldlYnZpZXdFdmVudChldmVudDogYW55LCBtc2c6IGFueSkge1xuICBjb25zb2xlLmxvZyhgb25XZWJ2aWV3RXZlbnQgJHttc2cuYWN0aW9uSWR9ICR7SlNPTi5zdHJpbmdpZnkobXNnKX1gKVxuICBzd2l0Y2ggKG1zZy5hY3Rpb25JZCkge1xuICAgIGNhc2UgJ2ZldGNoRmlsZUJ5Rm9sZGVySWQnOlxuICAgICAgZmV0Y2hGaWxlQnlGb2xkZXJJZChtc2cuYm9keS5pZClcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ2ZldGNoUmVuY2V0JzpcbiAgICAgIGZldGNoUmVuY2V0KClcbiAgICAgIGJyZWFrO1xuICAgIGNhc2UgJ2ZldGNoVXNlclN0YXRlJzpcbiAgICAgIGZldGNoVXNlclN0YXRlKClcbiAgICAgIGJyZWFrO1xuICAgIGRlZmF1bHQ6XG4gICAgICBicmVhaztcbiAgfVxufVxuZnVuY3Rpb24gc2VuZEVycihhY3Rpb25JZDogc3RyaW5nLCByZWFzb246IGFueSkge1xuICBpcGNSZW5kZXJlci5zZW5kU3luYyhldmVudE5hbWUsIHsgZXJyOiByZWFzb24sIGFjdGlvbklkIH0pXG59XG4vLyDmnIDov5Hmlofku7ZcbmZ1bmN0aW9uIGZldGNoUmVuY2V0KCkge1xuICBjb25zdCBhY3Rpb25JZCA9ICdyZWNlbnRGaWxlJ1xuICBmZXRjaChcImh0dHBzOi8vd3d3LmZpZ21hLmNvbS9hcGkvcmVjZW50X2ZpbGVzXCIpXG4gICAgLnRoZW4ociA9PiB7XG4gICAgICByZXR1cm4gci5qc29uKClcbiAgICB9KVxuICAgIC50aGVuKChyZXN1bHQpID0+IHtcbiAgICAgIGNvbnN0IG9rID0gaXBjUmVuZGVyZXIuc2VuZFN5bmMoZXZlbnROYW1lLCB7IGJvZHk6IHJlc3VsdCwgYWN0aW9uSWQgfSlcbiAgICAgIGNvbnNvbGUubG9nKGAke2FjdGlvbklkfSByZXN1bHQ6JHtva30gZGF0YToke3Jlc3VsdH1gKVxuICAgIH0pXG4gICAgLmNhdGNoKChlcnIpID0+IHtcbiAgICAgIHNlbmRFcnIoYWN0aW9uSWQsIGVyci5tZXNzYWdlKVxuICAgIH0pXG59XG4vLyDojrflj5bmiYDmnInlrZjlnKjnmoTmlofku7blpLlcbmZ1bmN0aW9uIGZldGNoVXNlclN0YXRlKCkge1xuICBjb25zdCBhY3Rpb25JZCA9ICd1c2VyU3RhdGUnXG4gIHJldHVybiBmZXRjaCgnaHR0cHM6Ly93d3cuZmlnbWEuY29tL2FwaS91c2VyL3N0YXRlJylcbiAgICAudGhlbihyID0+IHtcbiAgICAgIHJldHVybiByLmpzb24oKVxuICAgIH0pXG4gICAgLnRoZW4oKHJlc3VsdCkgPT4ge1xuICAgICAgY29uc3Qgb2sgPSBpcGNSZW5kZXJlci5zZW5kU3luYyhldmVudE5hbWUsIHsgYm9keTogcmVzdWx0LCBhY3Rpb25JZCB9KVxuICAgICAgY29uc29sZS5sb2coYCR7YWN0aW9uSWR9IHJlc3VsdDoke29rfSBkYXRhOiR7cmVzdWx0fWApXG4gICAgICByZXR1cm4gcmVzdWx0XG4gICAgfSlcblxufVxuXG5mdW5jdGlvbiBmZXRjaEZpbGVCeUZvbGRlcklkKGZvbGRlcklkOiBzdHJpbmcpIHtcbiAgY29uc3QgYWN0aW9uSWQgPSAnZmlsZUJ5RmlsZGVySWQnXG4gIHJldHVybiBmZXRjaChgaHR0cHM6Ly93d3cuZmlnbWEuY29tL2FwaS9mb2xkZXJzLyR7Zm9sZGVySWR9L2ZpbGVzYClcbiAgICAudGhlbihyID0+IHtcbiAgICAgIHJldHVybiByLmpzb24oKVxuICAgIH0pXG4gICAgLnRoZW4oKHJlc3VsdCkgPT4ge1xuICAgICAgY29uc3Qgb2sgPSBpcGNSZW5kZXJlci5zZW5kU3luYyhldmVudE5hbWUsIHsgYm9keTogcmVzdWx0LCBhY3Rpb25JZCB9KVxuICAgICAgY29uc29sZS5sb2coYCR7YWN0aW9uSWR9IHJlc3VsdDoke29rfSBkYXRhOiR7cmVzdWx0fWApXG4gICAgICByZXR1cm4gcmVzdWx0XG4gICAgfSlcbiAgICAuY2F0Y2goKGVycikgPT4ge1xuICAgICAgc2VuZEVycihhY3Rpb25JZCwgZXJyLm1lc3NhZ2UpXG4gICAgfSlcbn0iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBLE1BQU0sRUFBRSxnQkFBZ0IsUUFBUSxVQUFVO0FBQzFDLE1BQU0sWUFBWTtBQUNsQixNQUFNLGtCQUFrQjtBQUN4QixPQUFPLFNBQVMsV0FBWTtBQUM1QjtBQUNBLFlBQVksR0FBRyxpQkFBaUIsY0FBYztBQUM5Qyx3QkFBd0IsT0FBWSxLQUFVO0FBQzVDLFVBQVEsSUFBSSxrQkFBa0IsSUFBSSxZQUFZLEtBQUssVUFBVSxHQUFHLEdBQUc7QUFDbkUsVUFBUSxJQUFJO0FBQUEsU0FDTDtBQUNpQiwwQkFBQSxJQUFJLEtBQUssRUFBRTtBQUMvQjtBQUFBLFNBQ0c7QUFDUztBQUNaO0FBQUEsU0FDRztBQUNZO0FBQ2Y7QUFBQTtBQUlOO0FBQ0EsaUJBQWlCLFVBQWtCLFFBQWE7QUFDOUMsY0FBWSxTQUFTLFdBQVcsRUFBRSxLQUFLLFFBQVEsVUFBVTtBQUMzRDtBQUVBLHVCQUF1QjtBQUNyQixRQUFNLFdBQVc7QUFDWCxRQUFBLHdDQUF3QyxFQUMzQyxLQUFLLENBQUssTUFBQTtBQUNULFdBQU8sRUFBRTtFQUFLLENBQ2YsRUFDQSxLQUFLLENBQUMsV0FBVztBQUNWLFVBQUEsS0FBSyxZQUFZLFNBQVMsV0FBVyxFQUFFLE1BQU0sUUFBUSxVQUFVO0FBQ3JFLFlBQVEsSUFBSSxHQUFHLG1CQUFtQixXQUFXLFFBQVE7QUFBQSxFQUFBLENBQ3RELEVBQ0EsTUFBTSxDQUFDLFFBQVE7QUFDTixZQUFBLFVBQVUsSUFBSSxPQUFPO0FBQUEsRUFBQSxDQUM5QjtBQUNMO0FBRUEsMEJBQTBCO0FBQ3hCLFFBQU0sV0FBVztBQUNqQixTQUFPLE1BQU0sc0NBQXNDLEVBQ2hELEtBQUssQ0FBSyxNQUFBO0FBQ1QsV0FBTyxFQUFFO0VBQUssQ0FDZixFQUNBLEtBQUssQ0FBQyxXQUFXO0FBQ1YsVUFBQSxLQUFLLFlBQVksU0FBUyxXQUFXLEVBQUUsTUFBTSxRQUFRLFVBQVU7QUFDckUsWUFBUSxJQUFJLEdBQUcsbUJBQW1CLFdBQVcsUUFBUTtBQUM5QyxXQUFBO0FBQUEsRUFBQSxDQUNSO0FBRUw7QUFFQSw2QkFBNkIsVUFBa0I7QUFDN0MsUUFBTSxXQUFXO0FBQ2pCLFNBQU8sTUFBTSxxQ0FBcUMsZ0JBQWdCLEVBQy9ELEtBQUssQ0FBSyxNQUFBO0FBQ1QsV0FBTyxFQUFFO0VBQUssQ0FDZixFQUNBLEtBQUssQ0FBQyxXQUFXO0FBQ1YsVUFBQSxLQUFLLFlBQVksU0FBUyxXQUFXLEVBQUUsTUFBTSxRQUFRLFVBQVU7QUFDckUsWUFBUSxJQUFJLEdBQUcsbUJBQW1CLFdBQVcsUUFBUTtBQUM5QyxXQUFBO0FBQUEsRUFBQSxDQUNSLEVBQ0EsTUFBTSxDQUFDLFFBQVE7QUFDTixZQUFBLFVBQVUsSUFBSSxPQUFPO0FBQUEsRUFBQSxDQUM5QjtBQUNMOyJ9

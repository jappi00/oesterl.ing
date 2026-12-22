// www.oesterl.ing → oesterl.ing, path and query stay
export default {
  fetch(request) {
    const url = new URL(request.url);
    return Response.redirect('https://oesterl.ing' + url.pathname + url.search, 301);
  }
};

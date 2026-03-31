

exports.page404 =  (req, res) => {
    res.status(404).render('store/404-page', { title: 'Page Not Found', currPage: '404' });
};






function tasKagitMakas(oyuncuTKM) {
  function bilgisayarSecim() {
    let bilgisayar = Math.floor(Math.random() * 3);
    if (bilgisayar === 0) {
      return 'taş';
    } else if (bilgisayar === 1) {
      return 'kağıt';
    } else {
      return 'makas';
    }
  }
  let bilgisayarTKM = bilgisayarSecim();
  if (oyuncuTKM === bilgisayarTKM) {
    return (
      'Senin seçimin: ' +
      oyuncuTKM +
      '. Bilgisayarın seçimi: ' +
      bilgisayarTKM +
      '. Beraberlik!'
    );
  } else if (
    (oyuncuTKM === 'taş' && bilgisayarTKM === 'makas') ||
    (oyuncuTKM === 'makas' && bilgisayarTKM === 'kağıt') ||
    (oyuncuTKM === 'kağıt' && bilgisayarTKM === 'taş')
  ) {
    return (
      'Senin seçimin: ' +
      oyuncuTKM +
      '. Bilgisayarın seçimi: ' +
      bilgisayarTKM +
      '. Kazandın!'
    );
  } else if (
    (oyuncuTKM === 'taş' && bilgisayarTKM === 'kağıt') ||
    (oyuncuTKM === 'makas' && bilgisayarTKM === 'taş') ||
    (oyuncuTKM === 'kağıt' && bilgisayarTKM === 'makas')
  ) {
    return (
      'Senin seçimin: ' +
      oyuncuTKM +
      '. Bilgisayarın seçimi: ' +
      bilgisayarTKM +
      '. Kaybettin!'
    );
  }
}
tasKagitMakas('kağıt');

module.exports = tasKagitMakas;
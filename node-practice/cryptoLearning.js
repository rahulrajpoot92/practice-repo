const crypto = require('crypto');

// const salt = crypto.randomBytes(32).toString('hex');

// const hash = crypto.createHash('sha256').update(salt).digest('hex');

// console.log(salt);
// console.log(hash);

// const hash = crypto.createHash('sha512');
// console.log('hash',hash);

// const upd = hash.update(salt);
// console.log('upd',upd);

// const dig = upd.digest('hex');
// console.log(dig);


// const buf = Buffer.from('abc');
// console.log(buf);

  const rawToken1= crypto.randomBytes(40).toString('hex');
  console.log('rawToken1',rawToken1);

  const rawToken2 = crypto.randomBytes(100).toString('hex');
  console.log('rawToken2',rawToken2); 

  token1 = crypto.createHash('sha256').update(rawToken1).digest('hex');
  console.log('token1',token1);

  token2 = crypto.createHash('sha256').update(rawToken2).digest('hex');
  console.log('token2',token2);

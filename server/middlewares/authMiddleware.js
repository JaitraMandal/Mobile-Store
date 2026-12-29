const crypto = require('crypto');
const jwt = require('jsonwebtoken');

let publicKey;

function getPublicKey() {  
  publicKey ??= crypto.createPublicKey(crypto.createPrivateKey({
    key: Buffer.from(process.env.RSA_PRIVATE_KEY, 'base64'),
    format: 'der',
    type: 'pkcs8',
  }));
  return publicKey;
}

exports.requireAuth = (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Login required' });
  }

  try {
    const payload = jwt.verify(token, getPublicKey(), { algorithms: ['RS256'] });
    req.user = { email: payload.sub };
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};
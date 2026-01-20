const jwt = require('jsonwebtoken');
const config = require('../config/config');
const RefreshToken = require('../models/RefreshToken.model');

const generateAccessToken = (userId, role) => {
  const payload = { sub: userId, role };
  const token = jwt.sign(payload, config.jwt.accessSecret, {
    expiresIn: config.jwt.accessExpiresIn,
  });
  return token;
};

const generateRefreshToken = async (userId, ipAddress) => {
  const payload = { sub: userId };
  const token = jwt.sign(payload, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpiresIn,
  });

  const decoded = jwt.decode(token);
  const expiresAt = new Date(decoded.exp * 1000);

  const refreshToken = await RefreshToken.create({
    user: userId,
    token,
    expiresAt,
    createdByIp: ipAddress,
  });

  return refreshToken;
};

const buildAuthTokens = async (user, ipAddress) => {
  const accessToken = generateAccessToken(user._id, user.role);
  const refreshTokenDoc = await generateRefreshToken(user._id, ipAddress);

  return {
    accessToken,
    refreshToken: refreshTokenDoc.token,
  };
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  buildAuthTokens,
};

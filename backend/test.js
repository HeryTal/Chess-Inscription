import UserInfo from './models/infoUserModel.js';

async function test() {
  try {
    const user = await UserInfo.findByPk(1);
    console.log(user ? user.toJSON() : "Utilisateur non trouvé");
  } catch (err) {
    console.error(err);
  }
}

test();

import conf from "../configs/configuration";

import { Client, Account, ID } from "appwrite";

export class authService {
  client = new Client();
  account;
  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);
    this.account = new Account(this.client);
  }

  async createAccount({ email, password, name }) {
    const userAccount = await this.account.create(
      ID.unique(),
      email,
      password,
      name,
    );

    if (userAccount) {
      return this.login({ email, password });
    }

    return userAccount;
  }

  async login({ email, password }) {
    return await this.account.createEmailPasswordSession(email, password);
  }

  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      console.log("Appwrite service :: getCurrentUser :: error", error);
    }
    return null;
  }

  async logout() {
    return await this.account.deleteSessions();
  }

  async forgotPassword(email) {
    return await this.account.createRecovery(
      email,
      `${window.location.origin}/reset-password`,
    );
  }

  async resetPassword(userId, secret, password) {
    return await this.account.updateRecovery(userId, secret, password);
  }
}

const AuthService = new authService();

export default AuthService;

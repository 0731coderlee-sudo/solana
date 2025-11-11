import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Counter } from "../target/types/counter";
import { PublicKey, SystemProgram } from "@solana/web3.js";
import { expect } from "chai";
import { BN } from "@coral-xyz/anchor";

describe("counter", () => {
  // 配置客户端使用本地集群
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.counter as Program<Counter>;
  const provider = anchor.AnchorProvider.env();

  // 测试用的 seed 值
  const seed = new BN(12345);
  let counterPda: PublicKey;
  let authority: anchor.web3.Keypair;

  before(async () => {
    // 创建测试用的 authority（如果使用默认钱包，可以跳过）
    authority = anchor.web3.Keypair.generate();
    
    // 派生 PDA 地址
    [counterPda] = PublicKey.findProgramAddressSync(
      [
        Buffer.from("counter"),
        seed.toArrayLike(Buffer, "le", 8),
        authority.publicKey.toBuffer(),
      ],
      program.programId
    );

    // 给 authority 账户空投一些 SOL（用于支付交易费用）
    if (provider.connection) {
      const signature = await provider.connection.requestAirdrop(
        authority.publicKey,
        2 * anchor.web3.LAMPORTS_PER_SOL
      );
      await provider.connection.confirmTransaction(signature);
    }
  });

  it("初始化计数器账户", async () => {
    try {
      const tx = await program.methods
        .initialize(seed)
        .accounts({
          counter: counterPda,
          authority: authority.publicKey,
          systemProgram: SystemProgram.programId,
        })
        .signers([authority])
        .rpc();

      console.log("初始化交易签名:", tx);

      // 验证计数器账户已创建并初始化为 0
      const counterAccount = await program.account.counter.fetch(counterPda);
      expect(counterAccount.count.toNumber()).to.equal(0);
      expect(counterAccount.authority.toString()).to.equal(
        authority.publicKey.toString()
      );

      console.log("✅ 计数器初始化成功，count =", counterAccount.count.toString());
    } catch (err) {
      console.error("初始化失败:", err);
      throw err;
    }
  });

  it("增加计数器", async () => {
    // 先获取当前值
    const beforeAccount = await program.account.counter.fetch(counterPda);
    const beforeCount = beforeAccount.count.toNumber();

    // 调用 increment
    const tx = await program.methods
      .increment()
      .accounts({
        counter: counterPda,
        authority: authority.publicKey,
      })
      .signers([authority])
      .rpc();

    console.log("增加计数器交易签名:", tx);

    // 验证计数器已增加
    const afterAccount = await program.account.counter.fetch(counterPda);
    const afterCount = afterAccount.count.toNumber();
    expect(afterCount).to.equal(beforeCount + 1);

    console.log("✅ 计数器增加成功，count =", afterCount);
  });

  it("多次增加计数器", async () => {
    // 获取初始值
    const initialAccount = await program.account.counter.fetch(counterPda);
    const initialCount = initialAccount.count.toNumber();

    // 连续增加 5 次
    const incrementCount = 5;
    for (let i = 0; i < incrementCount; i++) {
      await program.methods
        .increment()
        .accounts({
          counter: counterPda,
          authority: authority.publicKey,
        })
        .signers([authority])
        .rpc();
    }

    // 验证最终值
    const finalAccount = await program.account.counter.fetch(counterPda);
    const finalCount = finalAccount.count.toNumber();
    expect(finalCount).to.equal(initialCount + incrementCount);

    console.log(
      `✅ 连续增加 ${incrementCount} 次成功，count 从 ${initialCount} 变为 ${finalCount}`
    );
  });

  it("验证权限：非 authority 不能增加计数器", async () => {
    // 创建一个新的 keypair（不是 authority）
    const unauthorizedUser = anchor.web3.Keypair.generate();

    // 尝试用非 authority 调用 increment，应该失败
    try {
      await program.methods
        .increment()
        .accounts({
          counter: counterPda,
          authority: unauthorizedUser.publicKey, // 使用未授权的用户
        })
        .signers([unauthorizedUser])
        .rpc();

      // 如果执行到这里，说明测试失败（应该抛出错误）
      expect.fail("应该抛出未授权错误");
    } catch (err) {
      // 验证错误类型
      expect(err.toString()).to.include("Unauthorized");
      console.log("✅ 权限验证成功：非 authority 无法增加计数器");
    }
  });

  it("验证计数器数据持久化", async () => {
    // 获取当前值
    const beforeAccount = await program.account.counter.fetch(counterPda);
    const beforeCount = beforeAccount.count.toNumber();

    // 增加一次
    await program.methods
      .increment()
      .accounts({
        counter: counterPda,
        authority: authority.publicKey,
      })
      .signers([authority])
      .rpc();

    // 重新获取账户数据，验证数据已持久化
    const afterAccount = await program.account.counter.fetch(counterPda);
    expect(afterAccount.count.toNumber()).to.equal(beforeCount + 1);
    expect(afterAccount.authority.toString()).to.equal(
      authority.publicKey.toString()
    );

    console.log("✅ 数据持久化验证成功");
  });
});

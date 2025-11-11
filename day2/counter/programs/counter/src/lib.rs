use anchor_lang::prelude::*;

declare_id!("2zuE2FmuhQiJVV2HASTWZTB1nm7njKxqNEDbfM5zKGw2");

#[program]
pub mod counter {
    use super::*;

    /// 初始化计数器账户
    /// 使用 seed 派生出 PDA 账户，并初始化 count = 0
    pub fn initialize(ctx: Context<Initialize>, _seed: u64) -> Result<()> {
        let counter = &mut ctx.accounts.counter;
        counter.count = 0;
        counter.authority = ctx.accounts.authority.key();
        msg!("计数器已初始化，count = {}", counter.count);
        Ok(())
    }

    /// 增加计数器
    /// 将账户中的 count 加 1
    pub fn increment(ctx: Context<Increment>) -> Result<()> {
        let counter = &mut ctx.accounts.counter;
        counter.count = counter.count.checked_add(1).unwrap();
        msg!("计数器已增加，当前 count = {}", counter.count);
        Ok(())
    }
}

#[derive(Accounts)]
#[instruction(_seed: u64)]
pub struct Initialize<'info> {
    #[account(
        init,
        payer = authority,
        space = 8 + Counter::INIT_SPACE,
        seeds = [b"counter", _seed.to_le_bytes().as_ref(), authority.key().as_ref()],
        bump
    )]
    pub counter: Account<'info, Counter>,
    
    #[account(mut)] //标记为可变账户，表示该账户在指令执行期间可以被修改
    pub authority: Signer<'info>,
    
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Increment<'info> {
    #[account(
        mut,
        has_one = authority @ CounterError::Unauthorized
    )]
    pub counter: Account<'info, Counter>,
    
    pub authority: Signer<'info>,
}

#[account]
#[derive(InitSpace)]
pub struct Counter {
    pub count: u64,
    pub authority: Pubkey,
}

#[error_code]
pub enum CounterError {
    #[msg("未授权的操作")]
    Unauthorized,
}


// /**
//  * 
//  #[program] Anchor 框架的程序入口宏，用于标记 Solana 程序的指令模块。
//  #[derive(Accounts)] 是 Anchor 的账户验证宏，用于定义指令所需的账户结构，并在执行前自动验证这些账户。
//  */
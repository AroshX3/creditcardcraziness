import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <>
      <section>
        <div className="container">
          <div className="">
            <div className="pb-10 pt-10">
              <h3 className="text-[40px] sm:text-[70px] font-semibold text-center">
                Welcome!
              </h3>
              <p className="text-[10px] text-[#474747] text-center p-5 sm:text-[20px]">
                Hello User, Hope you are doing great. This is not a real
                financial platform. This is actualy a game based on a real life
                game we play at home called <b>Credit Card Craziness</b>.
                Basicly you have dices to roll, One for earning fake money and
                other to encounter random events based on your number in dice.
                The goal of the game is to get the <b>Bank Credit</b>, Which is
                the last credit card. And just like that you win. Credit card
                gives you 2x, 3x, 4x, 5x the ammount of fake money you give for
                one use. You can use Credit card again in certail time. This is
                a real life game created in web brower. Hope you have fun time.
                And After winning a game you can save your earning by Logging
                in. By Logging in You can join the {""}
                <Link className="text-[#d6b600] font-bold" href="">
                  LeaderBoard
                </Link>
                and participate with others. If you are able to Stay <i>1st</i>
                in the leaderBoard for certail time you'll get 2500, 3000 or
                higher rewards. And as for the 2nd and 3rd Position tgi
                You can find more about me by clicking{" "}
                <Link className="underline" href="">
                  here
                </Link>
              </p>
            </div>
            <div className="pb-10">
              <h3 className="text-[30px] sm:text-[50px] font-semibold pl-4">Log In!</h3>
              <p className="p-7 text-[13px] sm:text-[20px]">
                By logging In you can save fake money and participate with
                others in LeaderBoard. Click <Link href='' className="underline">here</Link> to Log In, And in
                you Dont have a Account just make one, you dont need a real
                google account for this site.. make a random account and your
                good to go!
              </p>
            </div>
            <div>
              <h3 className="text-[30px] sm:text-[50px] font-semibold pl-4">What to do after Logging in?</h3>
              <p className="p-7 text-[13px] sm:text-[20px]">
                After loggin in you can play when ever you are willing to play. You can click <Link href='' className="underline
                ">here</Link> to instantly Play a round.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

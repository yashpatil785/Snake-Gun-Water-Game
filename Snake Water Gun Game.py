import random

def game_win(user,computer):
    #snake vs snake
    if user == computer:
        return None
    
   #snake vs water
    if user == "s" and computer == "w":     
        return True
    if user == "w" and computer == "s":
        return False
    
    #Water vs Gun
    if user == "w" and computer == "g":
        return True
    if user =="g" and computer == "w":
        return False
    
    #Gun vs Snake
    if user == "g" and computer == "s":
        return True
    if user == "s" and computer == "g":
        return False
    
rand=random.randint(1,3)
# computer conditional 
print("Computer turn is:Snake (s),Water (w),Gun(g)")
if rand == 1:
    computer = "s"
elif rand == 2:
    computer = "w"
else:
    computer = "g"          

user=input("Your turn:Snake(s),Water(w),Gun(g):").lower()

# result Decide
result=game_win(user,computer)
print(f"Computer choose:{computer}")    
print(f"You choose:{user}")

if result is None:
    print("Draw the Game!")
elif (result):
    print("You win the Game!")  
else:
    print("You lose the Game!")
    

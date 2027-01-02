// Exported from game/balance.gd. Do not edit by hand.
const GAME = {
 "PLAYER": {
  "push_decay": 12.0,
  "jump_velocity": 5.0,
  "eye_height": 1.45,
  "move_speed": 3.6,
  "invulnerable_time": 0.4,
  "death_delay": 1.0,
  "hurt_shake_min": 0.4,
  "hurt_shake_max": 0.7,
  "hurt_shake_full": 0.3,
  "hurt_shake_time": 0.3
 },
 "MOVEMENT": {
  "max_speed_mult": 1.3,
  "speed_cap": 3.0,
  "buffer": 0.12,
  "land_blend": 0.3,
  "travel_time": 0.35,
  "brake_dot": -0.3,
  "dash": {
   "distance": 5.0,
   "time": 0.18,
   "charges": 1,
   "most": 5,
   "recharge": 6.0,
   "invulnerable": 0.12,
   "blend": 0.15,
   "exit_speed": 2.2,
   "fov_kick": 9.0,
   "streak_time": 0.32,
   "puff_speed": 1.4,
   "volume_db": -5.0,
   "ready_volume_db": -13.0
  },
  "slide": {
   "burst": 2.0,
   "end": 1.3,
   "time": 1.1,
   "fade_power": 1.6,
   "least": 1.1,
   "steer_deg": 75.0,
   "brake": 14.0,
   "stop_at": 0.6,
   "cooldown": 1.0,
   "lock_time": 1.0,
   "hop_loss": 0.15,
   "hop_loss_from": 3,
   "ready_volume_db": -16.0,
   "jump_height": 1.25,
   "jump_boost": 0.7,
   "jump_least": 2.0,
   "coyote": 0.15,
   "chain_keep": 0.82,
   "spray_ahead": 0.35,
   "volume_db": -8.0,
   "sound_fade": 260.0
  },
  "air": {
   "steer_deg": 110.0,
   "brake": 9.0
  },
  "camera": {
   "fov_blend": 14.0,
   "kick_return": 7.0,
   "speed_fov": 12.0,
   "jump_kick": 8.0,
   "wind_from": 2.0,
   "wind_rate": 2.6,
   "wind_strength": 0.8,
   "jump_volume_db": -4.0,
   "jump_puff_speed": 1.6,
   "tilt_deg": 4.0,
   "tilt_blend": 9.0,
   "slide_drop": 0.5,
   "drop_blend": 14.0
  },
  "streaks": {
   "count": 26,
   "radius": [
    0.75,
    1.7
   ],
   "from": [
    -9.0,
    -1.0
   ],
   "length": [
    0.8,
    2.4
   ],
   "width": 0.014
  }
 },
 "PLAYER_STATS": {
  "max_hp": 100.0,
  "hp_regen": 0.0,
  "momentum": 0.0,
  "armor": 0.0,
  "move_speed_mult": 1.0,
  "damage_mult": 1.0,
  "fire_rate_mult": 1.0,
  "pierce": 0.0,
  "crit_chance": 0.0,
  "snowball_effect": 0.0,
  "pickup_radius": 3.0,
  "giant_throw": 0.0,
  "headhunter": 0.0,
  "ice_breaker": 0.0,
  "inferno": 0.0,
  "snowballs_chance": 0.0,
  "last_stand": 0.0,
  "double_barrel": 0.0,
  "rudolphs_nose": 0.0,
  "headshot_mult": 0.0,
  "splitter": 0.0,
  "coal_heart": 0.0,
  "sleigh_ride": 0.0,
  "snowman_decoy": 0.0,
  "gift_wrap": 0.0,
  "reindeer_hop": 0.0,
  "afterburner": 0.0,
  "housetop": 0.0,
  "frost_trail": 0.0,
  "frozen_demise": 0.0,
  "death_wish": 0.0,
  "frost_nova": 0.0,
  "desperate_measures": 0.0,
  "santas_favourite": 0.0,
  "kindling": 0.0,
  "short_fuse": 0.0,
  "boss_damage": 0.0,
  "gluttony": 0.0,
  "lucky_charm": 0.0,
  "harvester": 0.0,
  "envy": 0.0,
  "candy_bonus": 0.0,
  "devil_deal": 0.0,
  "horns": 0.0,
  "krampus_sack": 0.0,
  "terror": 0.0,
  "birch_switch": 0.0,
  "pulsating_aura": 0.0,
  "long_night": 0.0,
  "debt_collector": 0.0,
  "adrenaline": 0.0,
  "krampus_favour": 0.0,
  "soul_price": 0.0,
  "translucent_pearl": 0.0,
  "wave_shield": 0.0,
  "crit_damage": 0.0,
  "lucky_dip": 0.0,
  "on_a_roll": 0.0,
  "air_mail": 0.0,
  "jawbreakers": 0.0,
  "sticky_sugar": 0.0,
  "packed_snow": 0.0,
  "wall_splat": 0.0,
  "line_up": 0.0,
  "frostbite": 0.0,
  "cold_start": 0.0,
  "extra_coal": 0.0,
  "soot": 0.0,
  "slow_burn": 0.0,
  "return_to_sender": 0.0,
  "bank_shot": 0.0,
  "wish_list": 0.0,
  "unwrapped": 0.0,
  "burnt_sugar": 0.0,
  "dig_in": 0.0,
  "twentieth_lick": 0.0,
  "candy_copter": 0.0,
  "spin_down": 0.0,
  "snow_jump": 0.0,
  "perfect_load": 0.0,
  "triple_load": 0.0,
  "strike": 0.0,
  "snowdrifts": 0.0,
  "hold_breath": 0.0,
  "mirror_ice": 0.0,
  "black_ice": 0.0,
  "ice_prism": 0.0,
  "sticky_bombs": 0.0,
  "minefield": 0.0,
  "chain_reaction": 0.0,
  "keeps_giving": 0.0,
  "twin_canes": 0.0,
  "candy_storm": 0.0,
  "snow_globe": 0.0,
  "northern_lights": 0.0,
  "ghost_train": 0.0,
  "coal_volcano": 0.0,
  "air_speed": 0.0,
  "extra_coal_time": 0.0,
  "glass_ornament": 0.0,
  "double_espresso": 0.0
 },
 "COMBAT": {
  "max_fire_rate": 3.0,
  "max_power": 2.5,
  "max_power_both": 1.55,
  "max_special": 2.0,
  "fuel_power": 2.0,
  "crit_multiplier": 2.0,
  "armor_most": 0.75,
  "armor_base": 0.893,
  "armor_least": 0.005,
  "crit_most": 1.0,
  "size_per_stack": 0.2,
  "splash_per_stack": 0.1,
  "splash_edge_fraction": 0.3
 },
 "WEAPONS": {
  "gift_box": {
   "name": "Gift Box",
   "scene": "res://game/weapons/gift_box.tscn",
   "projectile": "snowball",
   "damage": 10.0,
   "body_mult": 0.75,
   "fire_rate": 3.6,
   "projectile_speed": 28.0,
   "projectile_size": 0.12,
   "gravity": 4.0,
   "knockback": 4.0,
   "projectiles": 1,
   "spread_deg": 0.0,
   "disabled": []
  },
  "gatling": {
   "name": "Candy Cane Gatling",
   "scene": "res://game/weapons/gatling.tscn",
   "projectile": "snowball",
   "damage": 4.9,
   "body_mult": 0.75,
   "fire_rate": 9.0,
   "projectile_speed": 34.0,
   "projectile_size": 0.08,
   "gravity": 3.0,
   "knockback": 1.0,
   "projectiles": 1,
   "spread_deg": 3.0,
   "overload_per_hit": 0.04,
   "overload_hold": 0.8,
   "overload_drain": 1.5,
   "barrel_spin": 2.5,
   "disabled": []
  },
  "bazooka": {
   "name": "Snow Cannon",
   "scene": "res://game/weapons/bazooka.tscn",
   "max_power_both": 1.1,
   "projectile": "rocket",
   "damage": 72.0,
   "fire_rate": 0.5,
   "projectile_speed": 16.0,
   "projectile_size": 0.3,
   "gravity": 1.0,
   "knockback": 12.0,
   "projectiles": 1,
   "spread_deg": 0.0,
   "splash_radius": 4.0,
   "disabled": [
    "pierce",
    "headhunter"
   ]
  },
  "ray_gun": {
   "name": "Frost Ray",
   "scene": "res://game/weapons/ray_gun.tscn",
   "damage": 44.0,
   "body_mult": 0.75,
   "charge_time": 0.8,
   "auto_fire_when_full": false,
   "range": 40.0,
   "max_hits": 30,
   "knockback": 2.0,
   "fizzle_min_charge": 0.1,
   "glow_min": 0.5,
   "glow_max": 8.0,
   "fire_shake": 0.12,
   "pierce_all": true,
   "chain_range": 7.0,
   "chain_max": 12,
   "disabled": [
    "pierce",
    "snowball_effect",
    "splitter"
   ]
  },
  "coal_bomb": {
   "name": "Coal Bomb",
   "scene": "res://game/weapons/coal_bomb.tscn",
   "projectile": "coal_bomb",
   "damage": 41.0,
   "fire_rate": 0.8,
   "projectile_speed": 15.0,
   "projectile_size": 0.22,
   "gravity": 14.0,
   "lob_deg": 22.0,
   "knockback": 9.0,
   "projectiles": 1,
   "spread_deg": 0.0,
   "splash_radius": 5.0,
   "fuse": 1.2,
   "disabled": [
    "pierce",
    "headhunter"
   ]
  }
 },
 "ENEMIES": {
  "elf": {
   "max_hp": 30.0,
   "speed": 3.0,
   "contact_damage": 5.0,
   "attack_range": 1.1,
   "attack_cooldown": 1.0,
   "xp": 1,
   "candy_chance": 0.85,
   "candy_min": 1,
   "candy_max": 3
  },
  "kamikaze_elf": {
   "max_hp": 20.0,
   "speed": 3.3,
   "contact_damage": 0.0,
   "attack_range": 0.0,
   "attack_cooldown": 1.0,
   "xp": 2,
   "candy_chance": 0.75,
   "candy_min": 1,
   "candy_max": 3,
   "fuse_range": 2.5,
   "fuse_time": 1.2,
   "fuse_speed_mult": 0.4,
   "blast_radius": 4.0,
   "blast_player_damage": 12.0,
   "blast_enemy_damage": 80.0,
   "blast_shake": 0.6,
   "blast_hitstop": 0.08,
   "blink_slow": 0.25,
   "blink_fast": 0.05,
   "beep_pitch_start": 1.0,
   "beep_pitch_end": 2.2
  },
  "parachute_elf": {
   "max_hp": 30.0,
   "speed": 3.0,
   "contact_damage": 5.0,
   "attack_range": 1.1,
   "attack_cooldown": 1.0,
   "xp": 2,
   "candy_chance": 0.75,
   "candy_min": 1,
   "candy_max": 3,
   "spawn_height": 11.0,
   "descent_speed": 1.2,
   "sway_speed": 0.8,
   "sway_frequency": 0.35,
   "cut_gravity_mult": 2.0,
   "fall_damage": 20.0,
   "shield_damage_mult": 0.25,
   "shield_range": 30.0,
   "shield_retarget_time": 0.5
  },
  "crawler_elf": {
   "max_hp": 12.0,
   "speed": 6.0,
   "contact_damage": 3.0,
   "attack_range": 0.9,
   "attack_cooldown": 0.8,
   "xp": 1,
   "candy_chance": 0.6,
   "candy_min": 1,
   "candy_max": 3,
   "zigzag_amplitude": 0.35,
   "zigzag_frequency": 1.2
  },
  "torch_elf": {
   "max_hp": 45.0,
   "speed": 3.2,
   "contact_damage": 4.0,
   "attack_range": 1.1,
   "attack_cooldown": 1.0,
   "xp": 3,
   "candy_chance": 1.0,
   "candy_min": 2,
   "candy_max": 4,
   "keep_min": 10.0,
   "keep_max": 18.0,
   "back_speed_mult": 0.8,
   "strafe_speed_mult": 0.55,
   "strafe_switch": 2.5,
   "fire_interval": 5.0,
   "fire_jitter": 0.15,
   "first_shot": [
    1.5,
    3.5
   ],
   "fire_range": 24.0,
   "flight_time": 1.0,
   "arc_height": 3.0,
   "telegraph": 0.6,
   "shell": "fruitcake",
   "lead": false
  },
  "mortar_elf": {
   "max_hp": 25.0,
   "speed": 2.6,
   "contact_damage": 4.0,
   "attack_range": 1.1,
   "attack_cooldown": 1.0,
   "xp": 3,
   "candy_chance": 1.0,
   "candy_min": 2,
   "candy_max": 4,
   "plant": true,
   "keep_min": 18.0,
   "keep_max": 26.0,
   "replant_slack": 6.0,
   "back_speed_mult": 0.8,
   "retreat_within": 8.0,
   "retreat_time": 1.5,
   "retreat_speed_mult": 1.0,
   "fire_interval": 5.5,
   "fire_jitter": 0.15,
   "first_shot": [
    1.0,
    2.5
   ],
   "fire_range": 34.0,
   "flight_time": 1.6,
   "arc_height": 7.0,
   "telegraph": 0.8,
   "shell": "coal_shell",
   "lead": true,
   "lead_max": 6.0,
   "blast_radius": 3.0,
   "blast_damage": 12.0,
   "blast_push": 6.0,
   "blast_fx_scale": 0.7
  },
  "gift_elf": {
   "max_hp": 25.0,
   "speed": 4.5,
   "contact_damage": 0.0,
   "attack_range": 0.0,
   "attack_cooldown": 1.0,
   "xp": 3,
   "candy_chance": 1.0,
   "candy_min": 5,
   "candy_max": 5,
   "flee_distance": 9.0,
   "wander_time": 2.5,
   "wander_radius": 12.0,
   "drops_gift": true
  },
  "thief_elf": {
   "max_hp": 75.0,
   "speed": 4.6,
   "contact_damage": 0.0,
   "attack_range": 0.0,
   "attack_cooldown": 1.0,
   "xp": 6,
   "candy_chance": 0.0,
   "candy_min": 0,
   "candy_max": 0,
   "candy_gap": 0.25,
   "candy_hits": 12,
   "flee_distance": 0.0,
   "flee_step": 7.0,
   "think_time": 0.7,
   "extra": true,
   "blizzard_proof": true
  }
 },
 "CARDS": {
  "max_hp": {
   "name": "Max HP",
   "group": "survival",
   "stat": "max_hp",
   "value": 20.0,
   "mode": "add",
   "heal": true,
   "desc": "Take more hits before you drop"
  },
  "hp_regen": {
   "name": "HP Regen",
   "group": "survival",
   "stat": "hp_regen",
   "value": 1.0,
   "mode": "add",
   "heals": true,
   "desc": "Heal {0} HP a second, 3x as much while you stand still"
  },
  "armor": {
   "name": "Armor",
   "group": "survival",
   "stat": "armor",
   "value": 1.0,
   "mode": "add",
   "desc": "Every hit hurts you less"
  },
  "move_speed": {
   "name": "Move Speed",
   "group": "mobility",
   "stat": "move_speed_mult",
   "value": 0.08,
   "mode": "add",
   "also": {
    "momentum": 0.08
   },
   "label": "Move speed",
   "desc": "+{0%} speed, and up to +{1%} more while you keep moving"
  },
  "sweet_tooth": {
   "name": "Sweet Tooth",
   "group": "economy",
   "stat": "candy_bonus",
   "value": 1.0,
   "mode": "add",
   "also": {
    "pickup_radius": 1.0
   },
   "desc": "+{0} candy in every drop, and it flies to you from {1} m further"
  },
  "damage": {
   "name": "Damage",
   "group": "snowball",
   "stat": "damage_mult",
   "value": 0.15,
   "mode": "add",
   "desc": "Your shots hurt more"
  },
  "fire_rate": {
   "name": "Fire Rate",
   "group": "snowball",
   "tag": "speed",
   "stat": "fire_rate_mult",
   "value": 0.15,
   "mode": "add",
   "desc": "Shoot faster"
  },
  "pierce": {
   "name": "Pierce",
   "weapon": "gatling",
   "group": "snowball",
   "tag": "precision",
   "stat": "pierce",
   "value": 1.0,
   "mode": "add",
   "desc": "Snowballs pass through more elves"
  },
  "crit_chance": {
   "name": "Crit Chance",
   "group": "snowball",
   "tag": "precision",
   "stat": "crit_chance",
   "value": 0.08,
   "mode": "add",
   "desc": "Chance for a hit to do double damage"
  },
  "snowball_effect": {
   "name": "Bigger Snowballs",
   "weapon": "bazooka",
   "group": "snowball",
   "tag": "blast",
   "stat": "snowball_effect",
   "value": 1.0,
   "mode": "add",
   "desc": "Bigger snowballs, and their blasts reach 10% further"
  },
  "wrath": {
   "name": "Wrath",
   "group": "snowball",
   "stat": "boss_damage",
   "value": 0.25,
   "mode": "add",
   "desc": "More damage to elites and bosses"
  },
  "gluttony": {
   "name": "Gluttony",
   "group": "survival",
   "stat": "gluttony",
   "value": 10.0,
   "mode": "add",
   "desc": "Every consumable you buy in Santa's shop raises your max HP"
  },
  "envy": {
   "name": "Envy",
   "group": "snowball",
   "tag": "speed",
   "stat": "envy",
   "value": 0.15,
   "mode": "add",
   "desc": "More damage and fire rate while you have a shield (armor doesn't count)"
  },
  "battle_ready": {
   "name": "Battle Ready",
   "group": "survival",
   "stat": "wave_shield",
   "value": 1.0,
   "mode": "add",
   "desc": "Every wave starts with a shield of {shield}"
  },
  "sharp_icicles": {
   "name": "Sharp Icicles",
   "group": "snowball",
   "tag": "precision",
   "stat": "crit_damage",
   "value": 0.2,
   "mode": "add",
   "from_level": 25,
   "needs": "crit",
   "desc": "Critical hits deal more damage"
  },
  "splitter": {
   "name": "Snowball Splitter",
   "weapon": "gift_box",
   "group": "passive",
   "tag": "blast",
   "stat": "splitter",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "While shooting, a snowball splits into 3 on impact every 0.6 s"
  },
  "frozen_demise": {
   "name": "Shatter",
   "group": "passive",
   "tag": "freeze",
   "stat": "frozen_demise",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Elves you kill burst for 20% of their max HP within 3 m. Kills by a burst burst too, 3 times in a row at most (Gatling: 2 bursts a second)"
  },
  "death_wish": {
   "name": "Death Wish",
   "group": "passive",
   "stat": "death_wish",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Every 15th kill marks the toughest elf nearby. Kill it: a shockwave hits everyone within 12 m for its full max HP"
  },
  "frost_nova": {
   "name": "Frost Nova",
   "group": "passive",
   "tag": "freeze",
   "stat": "frost_nova",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Getting hit freezes elves around you (every 5 s)"
  },
  "desperate_measures": {
   "name": "Desperate Measures",
   "group": "passive",
   "tag": "risk",
   "stat": "desperate_measures",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "The first time in a wave you drop below 30% HP, enemies and their shots slow to 40% for 3 s. You don't"
  },
  "santas_favourite": {
   "name": "Santa's Favourite",
   "group": "passive",
   "stat": "santas_favourite",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Gift elves show up 3x as often"
  },
  "eagle_eye": {
   "name": "Eagle Eye",
   "weapon": "ray_gun",
   "group": "passive",
   "tag": "precision",
   "needs": "headshot",
   "stat": "headshot_mult",
   "value": 0.5,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Headshots deal x3 damage instead of x2"
  },
  "kindling": {
   "name": "Kindling",
   "weapon": "coal_bomb",
   "group": "passive",
   "tag": "fire",
   "needs": "crit",
   "stat": "kindling",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Critical hits set elves on fire for 3 s: 10% of a basic elf's HP a second (bosses: 10% of your shooting)"
  },
  "short_fuse": {
   "name": "Short Fuse",
   "weapon": "coal_bomb",
   "group": "passive",
   "tag": "blast",
   "needs": "blast",
   "stat": "short_fuse",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Blasts deal +50% damage to elves within 1.5 m of the centre"
  },
  "coal_heart": {
   "name": "Coal Heart",
   "group": "passive",
   "tag": "risk",
   "stat": "coal_heart",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Every 3rd shot fires a second one for free, but all healing is halved"
  },
  "lucky_charm": {
   "name": "Lucky Charm",
   "group": "passive",
   "stat": "lucky_charm",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "15% chance to block a hit completely"
  },
  "harvester": {
   "name": "Harvester",
   "group": "passive",
   "tag": "precision",
   "needs": "crit",
   "heals": true,
   "stat": "harvester",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Critical hits heal you 2 HP (at most 4 HP a second)"
  },
  "sleigh_ride": {
   "name": "Sleigh Ride",
   "group": "passive",
   "tag": "speed",
   "needs": "ability",
   "stat": "sleigh_ride",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Dashing or sliding through elves hits them and throws them aside"
  },
  "snowman_decoy": {
   "name": "Snowman Decoy",
   "group": "passive",
   "tag": "freeze",
   "stat": "snowman_decoy",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Every 20 s the next elf you hit turns into a snowman. The others attack it"
  },
  "gift_wrap": {
   "name": "Gift Wrap",
   "group": "passive",
   "tag": "blast",
   "stat": "gift_wrap",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Every 10th kill drops a present. Shoot it to tie up the elves around it"
  },
  "reindeer_hop": {
   "name": "Reindeer Hop",
   "group": "passive",
   "tag": "speed",
   "stat": "reindeer_hop",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Jump again in the air. The second jump throws every elf within 5 m away from you"
  },
  "afterburner": {
   "name": "Afterburner",
   "group": "passive",
   "tag": "speed",
   "needs": "dash",
   "stat": "afterburner",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Dash charges come back in 3.5 s instead of 6"
  },
  "housetop": {
   "name": "Up on the Housetop",
   "group": "passive",
   "tag": "speed",
   "stat": "housetop",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "+30% damage while your feet are off the ground"
  },
  "frost_trail": {
   "name": "Frost Trail",
   "group": "passive",
   "tag": "freeze",
   "needs": "slide",
   "stat": "frost_trail",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Sliding leaves frost on the floor for 4 s. Elves on it are slowed"
  },
  "lucky_dip": {
   "name": "Lucky Dip",
   "weapon": "gift_box",
   "group": "snowball",
   "tag": "precision",
   "stat": "lucky_dip",
   "value": 0.06,
   "mode": "add",
   "desc": "A throw can be a surprise gift: fire, a 1 s freeze or x3 damage"
  },
  "on_a_roll": {
   "name": "On a Roll",
   "weapon": "gift_box",
   "group": "snowball",
   "tag": "precision",
   "stat": "on_a_roll",
   "value": 0.2,
   "mode": "add",
   "desc": "Every hit in a row +2% damage, up to +{0%}%. A miss takes away half"
  },
  "air_mail": {
   "name": "Air Mail",
   "weapon": "gift_box",
   "group": "snowball",
   "tag": "speed",
   "also": {
    "air_speed": 0.15
   },
   "label": "Far damage",
   "stat": "air_mail",
   "value": 0.12,
   "mode": "add",
   "desc": "Snowballs fly {1%}% faster and do +{0%}% damage to enemies over 15 m away"
  },
  "jawbreakers": {
   "name": "Jawbreakers",
   "weapon": "gatling",
   "group": "snowball",
   "tag": "precision",
   "stat": "jawbreakers",
   "value": 0.05,
   "mode": "add",
   "desc": "Some shots are big hard candies: x4 damage and a real push"
  },
  "sticky_sugar": {
   "name": "Sticky Sugar",
   "weapon": "gatling",
   "group": "snowball",
   "tag": "freeze",
   "stat": "sticky_sugar",
   "value": 0.2,
   "mode": "add",
   "desc": "Every hit slows the elf by 2% for 2 s, up to {0%}% (50% at most, bosses 10%)"
  },
  "packed_snow": {
   "name": "Packed Snow",
   "weapon": "bazooka",
   "group": "snowball",
   "tag": "blast",
   "stat": "packed_snow",
   "value": 0.25,
   "mode": "add",
   "desc": "The enemy you hit directly takes more damage"
  },
  "wall_splat": {
   "name": "Wall Splat",
   "weapon": "bazooka",
   "group": "snowball",
   "tag": "blast",
   "stat": "wall_splat",
   "value": 0.4,
   "mode": "add",
   "desc": "Elves your blasts throw into a wall take {0%}% of the shot's damage"
  },
  "line_up": {
   "name": "Line Them Up",
   "weapon": "ray_gun",
   "group": "snowball",
   "tag": "precision",
   "stat": "line_up",
   "value": 0.05,
   "mode": "add",
   "desc": "Every enemy in the beam takes +{0%}% more than the one before it, for up to 6 enemies"
  },
  "frostbite": {
   "name": "Frostbite",
   "weapon": "ray_gun",
   "group": "snowball",
   "tag": "freeze",
   "stat": "frostbite",
   "value": 0.15,
   "mode": "add",
   "desc": "Enemies you hit lose another {0%}% of the beam's damage over 3 s"
  },
  "cold_start": {
   "name": "Cold Start",
   "weapon": "ray_gun",
   "group": "snowball",
   "tag": "speed",
   "stat": "cold_start",
   "value": 0.15,
   "mode": "add",
   "desc": "A beam that kills starts the next charge at {0%}% (45% at most)"
  },
  "extra_coal": {
   "name": "Extra Coal",
   "weapon": "coal_bomb",
   "group": "snowball",
   "tag": "fire",
   "also": {
    "extra_coal_time": 0.5
   },
   "label": "Fire damage",
   "needs": "fire",
   "stat": "extra_coal",
   "value": 0.2,
   "mode": "add",
   "desc": "Your fires burn +{0%}% harder and {1} s longer"
  },
  "soot": {
   "name": "Soot",
   "weapon": "coal_bomb",
   "group": "snowball",
   "tag": "blast",
   "stat": "soot",
   "value": 0.08,
   "mode": "add",
   "desc": "Elves hit by a blast do {0%}% less damage for 4 s (40% at most, bosses half)"
  },
  "slow_burn": {
   "name": "Slow Burn",
   "weapon": "coal_bomb",
   "group": "snowball",
   "tag": "risk",
   "stat": "slow_burn",
   "value": 0.15,
   "mode": "add",
   "desc": "A bomb does +{0%}% damage for every 0.5 s it waited on the floor (3 s at most)"
  },
  "return_to_sender": {
   "name": "Return to Sender",
   "weapon": "gift_box",
   "group": "passive",
   "tag": "precision",
   "stat": "return_to_sender",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Snowballs that hit nobody fly back to you and hit enemies on the way"
  },
  "bank_shot": {
   "name": "Bank Shot",
   "weapon": "gift_box",
   "group": "passive",
   "tag": "precision",
   "stat": "bank_shot",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Snowballs bounce once off walls and floors, x1.5 damage after it"
  },
  "wish_list": {
   "name": "Wish List",
   "weapon": "gift_box",
   "group": "passive",
   "tag": "risk",
   "stat": "wish_list",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "An elf nearby wears a gold bow. Kill it within 12 s: +1% damage for the rest of the run, up to +25%"
  },
  "unwrapped": {
   "name": "Unwrapped",
   "weapon": "gift_box",
   "group": "passive",
   "tag": "precision",
   "stat": "unwrapped",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "A headshot makes that enemy take +20% damage from everything for 4 s. Bosses too"
  },
  "burnt_sugar": {
   "name": "Burnt Sugar",
   "weapon": "gatling",
   "group": "passive",
   "tag": "fire",
   "stat": "burnt_sugar",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "After 4 s of shooting your candies set elves on fire. After 8 s the barrel jams for 1.5 s. Letting go cools it down in 2 s"
  },
  "dig_in": {
   "name": "Dig In",
   "weapon": "gatling",
   "group": "passive",
   "tag": "risk",
   "stat": "dig_in",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Stand still and shoot for 1 s: +30% fire rate and 20% less damage taken until you move"
  },
  "twentieth_lick": {
   "name": "Twentieth Lick",
   "weapon": "gatling",
   "group": "passive",
   "tag": "precision",
   "stat": "twentieth_lick",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Every 20th hit on the same enemy does the damage of 10 shots extra. Bosses too"
  },
  "candy_copter": {
   "name": "Candy Copter",
   "weapon": "gatling",
   "group": "passive",
   "tag": "speed",
   "stat": "candy_copter",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Shooting in the air makes you fall slowly. Shooting at the floor lifts you, up to 4 m high and 3 s a jump"
  },
  "spin_down": {
   "name": "Spin Down",
   "weapon": "gatling",
   "group": "passive",
   "tag": "blast",
   "stat": "spin_down",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Let go after at least 3 s of shooting: 12 candies fly out in a circle around you"
  },
  "snow_jump": {
   "name": "Snow Jump",
   "weapon": "bazooka",
   "group": "passive",
   "tag": "speed",
   "stat": "snow_jump",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Your blast near your feet throws you into the air. Landing slams everyone within 3 m for half a shot's damage"
  },
  "perfect_load": {
   "name": "Perfect Load",
   "weapon": "bazooka",
   "group": "passive",
   "tag": "precision",
   "stat": "perfect_load",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "The barrel flashes for 0.25 s when it is loaded. Press in that moment: +40% damage. Holding doesn't count"
  },
  "triple_load": {
   "name": "Triple Load",
   "weapon": "bazooka",
   "group": "passive",
   "tag": "blast",
   "stat": "triple_load",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Hold to load up to 3 balls, one per reload, and let go to fire them all"
  },
  "strike": {
   "name": "Strike!",
   "weapon": "bazooka",
   "group": "passive",
   "tag": "blast",
   "stat": "strike",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "An elf you hit directly flies off and hits every elf in its way within 8 m for half the shot's damage. Not bosses"
  },
  "snowdrifts": {
   "name": "Snowdrifts",
   "weapon": "bazooka",
   "group": "passive",
   "tag": "blast",
   "stat": "snowdrifts",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Elves killed by a blast leave a pile of snow for 10 s. Your next blast within 6 m sets it off: 30% of the shot's damage within 2.5 m"
  },
  "hold_breath": {
   "name": "Hold Your Breath",
   "weapon": "ray_gun",
   "group": "passive",
   "tag": "risk",
   "stat": "hold_breath",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Keep holding a full charge: up to x2 damage after 1.5 s more. You walk at half speed meanwhile"
  },
  "mirror_ice": {
   "name": "Mirror Ice",
   "weapon": "ray_gun",
   "group": "passive",
   "tag": "precision",
   "stat": "mirror_ice",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "The beam bounces off the first wall and goes on. It hits each enemy once"
  },
  "black_ice": {
   "name": "Black Ice",
   "weapon": "ray_gun",
   "group": "passive",
   "tag": "freeze",
   "stat": "black_ice",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "The beam leaves a line of ice on the floor for 4 s. Elves on it move at half speed"
  },
  "ice_prism": {
   "name": "Ice Prism",
   "weapon": "ray_gun",
   "group": "passive",
   "tag": "freeze",
   "needs": "freeze",
   "stat": "ice_prism",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "A frozen elf splits the beam into 3 beams of 40% damage, once per shot"
  },
  "sticky_bombs": {
   "name": "Sticky Bombs",
   "weapon": "coal_bomb",
   "group": "passive",
   "tag": "blast",
   "stat": "sticky_bombs",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "A bomb sticks to the enemy it hits and blows up 1 s later for +40% damage. If the enemy dies first, it blows up at once"
  },
  "minefield": {
   "name": "Minefield",
   "weapon": "coal_bomb",
   "group": "passive",
   "tag": "blast",
   "stat": "minefield",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Bombs that hit nobody stay as mines, 5 at most. They go off when an enemy comes within 2 m"
  },
  "chain_reaction": {
   "name": "Chain Reaction",
   "weapon": "coal_bomb",
   "group": "passive",
   "tag": "blast",
   "stat": "chain_reaction",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "A blast sets off your other bombs and mines within its reach, each next one 20% stronger and bigger, up to 5 in a row"
  }
 },
 "PASSIVES": {
  "splitter_interval": 0.6,
  "splitter_count": 3,
  "splitter_damage": 0.4,
  "splitter_size": 0.6,
  "splitter_speed": 12.0,
  "hop_jumps": 1,
  "hop_height": 1.0,
  "hop_radius": 5.0,
  "hop_push": 14.0,
  "afterburner_recharge": 3.5,
  "housetop_damage": 0.3,
  "trail_step": 1.6,
  "trail_radius": 1.3,
  "trail_time": 4.0,
  "demise_radius": 3.0,
  "demise_damage": 0.2,
  "demise_chain": 3,
  "demise_per_second": {
   "gatling": 2.0
  },
  "demise_burst": {
   "gatling": 4.0
  },
  "chain_most": 80,
  "chain_per_tick": 4,
  "icicle_per_second": 80.0,
  "icicle_burst": 40.0,
  "icicle_time": 0.12,
  "death_wish_every": 15,
  "death_wish_range": 12.0,
  "death_wish_time": 8.0,
  "death_wish_radius": 12.0,
  "death_wish_speed": 24.0,
  "death_wish_damage": 1.0,
  "death_wish_push": 14.0,
  "death_wish_color": "(0.7804, 0.4902, 1.0, 1.0)",
  "death_wish_mark": {
   "lift": 0.8,
   "size": 1.25,
   "far_size": 0.15,
   "spin": 1.6,
   "bob": 0.12
  },
  "coal_heart_every": 3,
  "coal_heart_delay": 0.09,
  "coal_heart_healing": 0.5,
  "sleigh_seconds": 1.5,
  "sleigh_reach": 1.35,
  "sleigh_push": 10.0,
  "sleigh_sound_gap": 0.09,
  "decoy_every": 20.0,
  "decoy_time": 5.0,
  "decoy_hits": 14.0,
  "decoy_lure": 12.0,
  "decoy_radius": 3.0,
  "decoy_freeze": 1.0,
  "gift_every": 10,
  "gift_time": 20.0,
  "gift_max": 3,
  "gift_radius": 5.0,
  "gift_damage": 0.8,
  "gift_tie": 2.0,
  "gift_boss_slow": 1.0,
  "gift_chain": 2,
  "gift_glint": 0.8,
  "gift_colors": [
   "(0.2941, 0.8784, 0.5412, 1.0)",
   "(1.0, 1.0, 1.0, 1.0)",
   "(1.0, 0.8235, 0.2902, 1.0)"
  ],
  "nova_radius": 5.0,
  "nova_freeze": 1.5,
  "nova_cooldown": 5.0,
  "desperate_hp": 0.3,
  "desperate_scale": 0.4,
  "desperate_time": 3.0,
  "favourite_gift_mult": 3.0,
  "kindling_dps": 5.0,
  "kindling_time": 3.0,
  "short_fuse_radius": 1.5,
  "short_fuse_mult": 1.5,
  "wrath_elites": true,
  "still_speed": 0.3,
  "still_delay": 0.5,
  "still_regen": 3.0,
  "momentum_time": 2.0,
  "momentum_min_speed": 1.0,
  "momentum_step": 0.02,
  "wave_shield": 25.0,
  "wave_shield_share": 0.15,
  "lucky_charm_chance": 0.15,
  "lucky_charm_protect": 0.3,
  "harvester_heal": 2.0,
  "harvester_cooldown": 0.5
 },
 "WEAPON_UPGRADES": {
  "heavy_present": {
   "name": "Heavy Present",
   "requires": "gift_box",
   "path": "a",
   "tier": 1,
   "tag": "precision",
   "text": "Big snowballs: x4 damage, x2 knockback.",
   "damage_mult": 4.0,
   "size_mult": 1.8,
   "speed_mult": 0.9,
   "knockback_mult": 2.0
  },
  "special_delivery": {
   "name": "Special Delivery",
   "requires": "gift_box",
   "path": "a",
   "tier": 2,
   "tag": "blast",
   "text": "Every hit bursts: 80% damage to elves within 2.5 m. Throws 35% faster.",
   "burst_damage": 0.8,
   "burst_radius": 2.5,
   "fire_rate_mult": 1.35
  },
  "regifting": {
   "name": "Regifting",
   "requires": "gift_box",
   "path": "b",
   "tier": 1,
   "tag": "speed",
   "text": "Throws 3 snowballs in a fan, x1.4 damage each, 30% faster.",
   "projectiles": 2.0,
   "spread_deg": 3.5,
   "damage_mult": 1.4,
   "fire_rate_mult": 1.3
  },
  "gift_storm": {
   "name": "Gift Storm",
   "requires": "gift_box",
   "path": "b",
   "tier": 2,
   "tag": "speed",
   "text": "5 snowballs, and each bounces on to 1 more elf.",
   "projectiles": 2.0,
   "bounces": 1.0
  },
  "express_delivery": {
   "name": "Express Delivery",
   "requires": "gift_box",
   "path": "a",
   "tier": 3,
   "tag": "blast",
   "text": "+60% damage. Bursts hit for 50% more and reach 1.5 m further.",
   "damage_mult": 1.6,
   "burst_damage": 0.4,
   "burst_radius": 1.5
  },
  "secret_santa": {
   "name": "Secret Santa",
   "requires": "gift_box",
   "path": "b",
   "tier": 3,
   "tag": "speed",
   "text": "7 snowballs, each bounces on to 2 elves. +20% damage, throws 40% faster.",
   "projectiles": 2.0,
   "bounces": 1.0,
   "damage_mult": 1.2,
   "fire_rate_mult": 1.4
  },
  "sugar_overload": {
   "name": "Sugar Overload",
   "requires": "gatling",
   "path": "a",
   "tier": 1,
   "tag": "speed",
   "text": "x2.2 damage. Every hit speeds the gatling up, to x1.75 fire rate.",
   "overload": 0.75,
   "damage_mult": 2.2
  },
  "sugar_crash": {
   "name": "Sugar Crash",
   "requires": "gatling",
   "path": "a",
   "tier": 2,
   "tag": "precision",
   "text": "+80% damage. At full speed, shots pierce 2 elves.",
   "full_ramp_pierce": 2.0,
   "damage_mult": 1.8
  },
  "peppermint_frost": {
   "name": "Peppermint Frost",
   "requires": "gatling",
   "path": "b",
   "tier": 1,
   "tag": "freeze",
   "text": "x3 damage. Icicles stick in elves. When one dies, up to 4 fly to the nearest elves within 6 m, hit like a shot and freeze them for 0.7 s.",
   "icicles": 4.0,
   "icicle_range": 6.0,
   "icicle_freeze": 0.7,
   "damage_mult": 3.0
  },
  "brittle": {
   "name": "Brittle",
   "requires": "gatling",
   "path": "b",
   "tier": 2,
   "tag": "freeze",
   "text": "+35% damage, 50% faster. Up to 8 icicles fly out, and frozen elves take +75% from the gatling.",
   "icicles": 4.0,
   "frozen_bonus": 0.75,
   "damage_mult": 1.35,
   "fire_rate_mult": 1.5
  },
  "candy_coma": {
   "name": "Candy Coma",
   "requires": "gatling",
   "path": "a",
   "tier": 3,
   "tag": "speed",
   "text": "+50% damage. Speeds up to x2.25 fire rate; at full speed shots pierce 3 elves.",
   "overload": 0.5,
   "full_ramp_pierce": 1.0,
   "damage_mult": 1.5
  },
  "polar_vortex": {
   "name": "Polar Vortex",
   "requires": "gatling",
   "path": "b",
   "tier": 3,
   "tag": "freeze",
   "text": "+15% damage. Icicles reach 9 m, and elves they kill send theirs out too, 3 times in a row at most.",
   "icicle_chain": 2.0,
   "icicle_range": 3.0,
   "damage_mult": 1.15
  },
  "snowball_earth": {
   "name": "Snowball Earth",
   "requires": "bazooka",
   "path": "a",
   "tier": 1,
   "tag": "blast",
   "text": "Blast radius x1.6, +70% damage, 20% faster.",
   "splash_radius_mult": 1.6,
   "damage_mult": 1.7,
   "size_mult": 1.3,
   "fire_rate_mult": 1.2
  },
  "rolling_snowball": {
   "name": "Snowball Effect",
   "requires": "bazooka",
   "path": "a",
   "tier": 2,
   "tag": "blast",
   "text": "The ball rolls on and explodes 3 times in total.",
   "rolls": 2.0,
   "roll_damage": 1.0,
   "size_mult": 1.3
  },
  "snowpocalypse": {
   "name": "Snowpocalypse",
   "requires": "bazooka",
   "path": "a",
   "tier": 3,
   "tag": "blast",
   "text": "The ball rolls on further: 5 blasts in total, each 25% bigger.",
   "rolls": 2.0,
   "splash_radius_mult": 1.25,
   "size_mult": 1.15
  },
  "deep_freeze": {
   "name": "Deep Freeze",
   "requires": "bazooka",
   "path": "b",
   "tier": 1,
   "tag": "freeze",
   "text": "x2 damage, 35% faster. Blasts are bigger, freeze elves for 1.5 s and leave a patch that slows them.",
   "damage_mult": 2.0,
   "blast_freeze": 1.5,
   "frost_zone": 1.0,
   "splash_radius_mult": 1.3,
   "fire_rate_mult": 1.35
  },
  "ice_age": {
   "name": "Ice Age",
   "requires": "bazooka",
   "path": "b",
   "tier": 2,
   "tag": "freeze",
   "text": "+20% damage. Frost patches last twice as long and hurt elves: 12% of a basic elf's HP a second.",
   "patch_time_add": 1.0,
   "patch_dps": 30.0,
   "patch_hp": 1.0,
   "damage_mult": 1.2
  },
  "permafrost": {
   "name": "Permafrost",
   "requires": "bazooka",
   "path": "b",
   "tier": 3,
   "tag": "freeze",
   "text": "+40% damage, 25% faster. Blasts freeze for 3 s; frost patches last longer and hurt twice as much.",
   "damage_mult": 1.4,
   "fire_rate_mult": 1.25,
   "blast_freeze": 1.5,
   "patch_time_add": 1.0,
   "patch_dps": 30.0,
   "patch_hp": 1.0
  },
  "chain_lightning": {
   "name": "Chain Lightning",
   "requires": "ray_gun",
   "path": "a",
   "tier": 1,
   "tag": "speed",
   "text": "+50% damage, charges 10% faster. The beam jumps from each elf hit to 3 more nearby (60% damage).",
   "damage_mult": 1.5,
   "chain_jumps": 3.0,
   "chain_damage": 0.6,
   "charge_time_mult": 0.9
  },
  "cold_snap": {
   "name": "Cold Snap",
   "requires": "ray_gun",
   "path": "a",
   "tier": 2,
   "tag": "freeze",
   "text": "+40% damage, charges 30% faster. Every elf hit freezes for 1 s.",
   "freeze_time": 1.0,
   "damage_mult": 1.4,
   "charge_time_mult": 0.7
  },
  "storm_front": {
   "name": "Storm Front",
   "requires": "ray_gun",
   "path": "a",
   "tier": 3,
   "tag": "speed",
   "text": "+40% damage. The beam jumps on to 6 elves, at 80% damage.",
   "chain_jumps": 3.0,
   "chain_damage": 0.2,
   "damage_mult": 1.4
  },
  "overcharge": {
   "name": "Overcharge",
   "requires": "ray_gun",
   "path": "b",
   "tier": 1,
   "tag": "precision",
   "text": "x2.6 damage. The beam is so wide it hits every elf it touches.",
   "damage_mult": 2.6,
   "beam_reach": 1.2
  },
  "absolute_zero": {
   "name": "Absolute Zero",
   "requires": "ray_gun",
   "path": "b",
   "tier": 2,
   "tag": "blast",
   "text": "Charges 28% faster. Elves killed by the beam explode for its full damage within 4 m.",
   "kill_burst_damage": 1.0,
   "kill_burst_radius": 4.0,
   "charge_time_mult": 0.72
  },
  "supernova": {
   "name": "Supernova",
   "requires": "ray_gun",
   "path": "b",
   "tier": 3,
   "tag": "blast",
   "text": "+50% damage, charges 20% faster. Beam kills explode for 150% within 6 m.",
   "damage_mult": 1.5,
   "charge_time_mult": 0.8,
   "kill_burst_damage": 0.5,
   "kill_burst_radius": 2.0
  },
  "cluster_coal": {
   "name": "Cluster Coal",
   "requires": "coal_bomb",
   "path": "a",
   "tier": 1,
   "tag": "blast",
   "text": "Splits into 3 bombs, thrown 25% faster.",
   "projectiles": 2.0,
   "spread_deg": 10.0,
   "size_mult": 0.8,
   "fire_rate_mult": 1.25
  },
  "carpet_bombing": {
   "name": "Carpet Bombing",
   "requires": "coal_bomb",
   "path": "a",
   "tier": 2,
   "tag": "blast",
   "text": "5 bombs instead of 3. +15% damage, 20% faster.",
   "projectiles": 2.0,
   "damage_mult": 1.15,
   "fire_rate_mult": 1.2
  },
  "naughty_barrage": {
   "name": "Naughty Barrage",
   "requires": "coal_bomb",
   "path": "a",
   "tier": 3,
   "tag": "blast",
   "text": "7 bombs instead of 5. +40% damage, blasts 20% bigger.",
   "projectiles": 2.0,
   "damage_mult": 1.4,
   "splash_radius_mult": 1.2
  },
  "hot_coals": {
   "name": "Hot Coals",
   "requires": "coal_bomb",
   "path": "b",
   "tier": 1,
   "tag": "fire",
   "text": "+90% damage, 35% faster. Leaves burning ground for 4 s: 12% of a basic elf's HP a second, never you.",
   "damage_mult": 1.9,
   "ember_dps": 20.0,
   "ember_hp": 1.0,
   "fire_rate_mult": 1.35
  },
  "wildfire": {
   "name": "Wildfire",
   "requires": "coal_bomb",
   "path": "b",
   "tier": 2,
   "tag": "fire",
   "text": "+45% damage, 35% faster. Burning elves that die set up to 3 elves near them on fire.",
   "ember_spread": 3.0,
   "ember_dps": 20.0,
   "damage_mult": 1.45,
   "fire_rate_mult": 1.35
  },
  "yule_log": {
   "name": "Yule Log",
   "requires": "coal_bomb",
   "path": "b",
   "tier": 3,
   "tag": "fire",
   "text": "+40% damage. Burning ground hurts twice as much; burning elves that die set 6 more on fire.",
   "ember_dps": 40.0,
   "ember_hp": 1.0,
   "ember_spread": 3.0,
   "damage_mult": 1.4
  }
 },
 "OFFER": {
  "tag_mult": 1.5,
  "path_levels": [
   5,
   10,
   25
  ]
 },
 "CARD_RARITY": {
  "rare_chance": 0.125,
  "rare_value_mult": 2.0,
  "legendary_chance": 0.0166666666666667,
  "late_from": 30,
  "late_rare": 0.006,
  "late_rare_max": 0.3,
  "late_legendary": 0.001,
  "late_legendary_max": 0.04
 },
 "LEGENDARY_CARDS": {
  "avalanche": {
   "name": "Avalanche",
   "weapon": "bazooka",
   "text": "Every 4 s of shooting, a giant snowball with the damage of 3 shots or 3 s of shooting, whichever is more",
   "stat": "giant_throw",
   "value": 1.0,
   "mode": "add"
  },
  "headhunter": {
   "name": "Headhunter",
   "weapon": "gift_box",
   "tag": "precision",
   "desc": "Headshot kills send the elf's head flying at the next elf. If that kills too, the next head flies",
   "text": "up to 5 in a row",
   "stat": "headhunter",
   "value": 1.0,
   "mode": "add"
  },
  "ice_breaker": {
   "name": "Ice Breaker",
   "weapon": "ray_gun",
   "tag": "freeze",
   "needs": "freeze",
   "text": "Frozen elves take x2 damage from everything (a slowed Rudolph x1.25)",
   "stat": "ice_breaker",
   "value": 1.0,
   "mode": "add"
  },
  "inferno": {
   "name": "Inferno",
   "tag": "fire",
   "text": "Every elf you hit catches fire: 18% of its max HP a second for 3 s (bosses: 25% of your shooting)",
   "stat": "inferno",
   "value": 1.0,
   "mode": "add"
  },
  "snowballs_chance": {
   "name": "Snowball's Chance",
   "text": "A snowball beside you grows with every kill. When you get hit, or when it is full, it rolls through the crowd: at least 2 s of your shooting to each (bosses 3 s)",
   "stat": "snowballs_chance",
   "value": 1.0,
   "mode": "add"
  },
  "last_stand": {
   "name": "Last Stand",
   "tag": "risk",
   "text": "Once per wave, a hit that would kill you leaves you at 1 HP, and nothing hurts you for 3 s",
   "stat": "last_stand",
   "value": 1.0,
   "mode": "add"
  },
  "double_barrel": {
   "name": "Double Barrel",
   "tag": "blast",
   "needs": "path",
   "text": "Santa sells your weapon's other path too: both paths work together, and its evolutions come to the shop as well",
   "stat": "double_barrel",
   "value": 1.0,
   "mode": "add"
  },
  "rudolphs_nose": {
   "name": "Rudolph's Nose",
   "tag": "precision",
   "boss_only": true,
   "text": "A red laser hits the nearest elf in sight every 3 s: a basic elf's full HP or 1 s of your shooting, whichever is more",
   "stat": "rudolphs_nose",
   "value": 1.0,
   "mode": "add"
  },
  "devil_deal": {
   "name": "Devil Deal",
   "tag": "risk",
   "text": "Your max HP becomes 1: all of it turns into a devil's shield. Kills refill it (1%, elites 5%), and it is full again after every wave. Max HP you gain later grows the shield",
   "stat": "devil_deal",
   "value": 1.0,
   "mode": "add"
  },
  "translucent_pearl": {
   "name": "Translucent Pearl",
   "text": "Every stat card counts once more: damage, fire rate, max HP, armor, speed, pierce, crits and more",
   "stat": "translucent_pearl",
   "value": 1.0,
   "mode": "add"
  },
  "keeps_giving": {
   "name": "The Gift That Keeps Giving",
   "weapon": "gift_box",
   "tag": "precision",
   "text": "Every hit has an 8% chance to throw a full-damage snowball from that enemy at the nearest other one, up to 5 in a row",
   "stat": "keeps_giving",
   "value": 1.0,
   "mode": "add"
  },
  "twin_canes": {
   "name": "Twin Canes",
   "weapon": "gatling",
   "tag": "speed",
   "text": "A second Gatling in your left hand aims by itself at another enemy in view, for 40% damage",
   "stat": "twin_canes",
   "value": 1.0,
   "mode": "add"
  },
  "candy_storm": {
   "name": "Candy Storm",
   "weapon": "gatling",
   "tag": "blast",
   "text": "Every 400 shots, candy rains for 4 s within 5 m of where you aim: 3 s of your shooting to every elf in it",
   "stat": "candy_storm",
   "value": 1.0,
   "mode": "add"
  },
  "snow_globe": {
   "name": "Snow Globe",
   "weapon": "bazooka",
   "tag": "freeze",
   "text": "Every 6th shot leaves a glass dome for 4 s. It pulls elves to the middle and stops enemy shots at its wall",
   "stat": "snow_globe",
   "value": 1.0,
   "mode": "add"
  },
  "northern_lights": {
   "name": "Northern Lights",
   "weapon": "ray_gun",
   "tag": "freeze",
   "text": "A full charge stays on for 1.5 s and follows your aim: after the first hit, 15% of the damage every 0.25 s",
   "stat": "northern_lights",
   "value": 1.0,
   "mode": "add"
  },
  "ghost_train": {
   "name": "Ghost Train",
   "weapon": "coal_bomb",
   "tag": "blast",
   "text": "Every 12 s of throwing, a toy train drives where you aim. It rams elves aside for a shot's damage and drops 4 bombs",
   "stat": "ghost_train",
   "value": 1.0,
   "mode": "add"
  },
  "horns": {
   "name": "Horns",
   "pact": true,
   "tag": "risk",
   "pact_cost": 0.5,
   "text": "Elves that touch you are gored: they lose 60% of their max HP and are thrown back (bosses: 2 s of your shooting, once a second)",
   "stat": "horns",
   "value": 1.0,
   "mode": "add"
  },
  "krampus_sack": {
   "name": "Krampus's Sack",
   "pact": true,
   "tag": "blast",
   "pact_cost": 0.45,
   "text": "Every 30 kills the sack opens at your feet and takes the 6 nearest elves (with their drops). A boss loses 5% of his HP instead",
   "stat": "krampus_sack",
   "value": 1.0,
   "mode": "add"
  },
  "terror": {
   "name": "Terror",
   "pact": true,
   "tag": "risk",
   "pact_cost": 0.4,
   "text": "When you're hit, every elf within 8 m flees for 2 s and takes +50% damage while scared. Once every 4 s",
   "stat": "terror",
   "value": 1.0,
   "mode": "add"
  },
  "birch_switch": {
   "name": "Birch Switch",
   "pact": true,
   "tag": "blast",
   "pact_cost": 0.35,
   "text": "Every 1.5 s of shooting you also lash everything within 6 m in front of you (half a second of your shooting, at least 60% of an elf's HP) and knock it back",
   "stat": "birch_switch",
   "value": 1.0,
   "mode": "add"
  },
  "pulsating_aura": {
   "name": "Pulsating Aura",
   "pact": true,
   "tag": "blast",
   "pact_cost": 0.35,
   "text": "Every 20 s of a wave you explode: every elf within 7 m takes 1.5 s of your shooting (at least 1.2 x an elf's HP)",
   "stat": "pulsating_aura",
   "value": 1.0,
   "mode": "add"
  },
  "long_night": {
   "name": "The Long Night",
   "pact": true,
   "tag": "precision",
   "pact_cost": 0.3,
   "text": "For the first 4 s of every wave the elves can't see you: they wander, and everything takes double damage",
   "stat": "long_night",
   "value": 1.0,
   "mode": "add"
  },
  "debt_collector": {
   "name": "Debt Collector",
   "pact": true,
   "tag": "risk",
   "pact_cost": 0.3,
   "text": "Whatever hits you up close is marked: it takes +60% damage from you, and killing it heals 3% of your max HP. Bosses too",
   "stat": "debt_collector",
   "value": 1.0,
   "mode": "add"
  },
  "adrenaline": {
   "name": "Adrenaline",
   "pact": true,
   "tag": "speed",
   "pact_cost": 0.25,
   "text": "Every 20 s of a wave, Reindeer Fuel kicks in. Each time, a 20% chance to lose 5 max HP",
   "stat": "adrenaline",
   "value": 1.0,
   "mode": "add"
  },
  "evil_eye": {
   "name": "Evil Eye",
   "pact": true,
   "tag": "precision",
   "pact_cost": 0.25,
   "text": "+20% crit chance",
   "stat": "crit_chance",
   "value": 0.2,
   "mode": "add"
  },
  "cloven_hooves": {
   "name": "Cloven Hooves",
   "pact": true,
   "tag": "speed",
   "pact_cost": 0.2,
   "text": "+25% move speed",
   "stat": "move_speed_mult",
   "value": 0.25,
   "mode": "add"
  },
  "krampus_favour": {
   "name": "Krampus's Favour",
   "pact": true,
   "tag": "risk",
   "pact_cost": 0.2,
   "text": "+0.75% damage and fire rate for every max HP you have paid Krampus (this deal too)",
   "stat": "krampus_favour",
   "value": 1.0,
   "mode": "add"
  },
  "soul_price": {
   "name": "Soul Price",
   "pact": true,
   "tag": "risk",
   "pact_cost": 0.2,
   "text": "+35% damage to bosses. Every boss you beat gives you 10 max HP back",
   "stat": "soul_price",
   "value": 1.0,
   "mode": "add"
  },
  "coal_volcano": {
   "name": "Coal Volcano",
   "weapon": "coal_bomb",
   "tag": "fire",
   "text": "Three blasts within 3 m and 3 s open a volcano for 5 s. Every 0.4 s it throws a burning lump at an elf within 8 m, for half a shot's damage",
   "stat": "coal_volcano",
   "value": 1.0,
   "mode": "add"
  }
 },
 "LEGENDARIES": {
  "ice_breaker_mult": 2.0,
  "ice_breaker_boss_mult": 1.25,
  "inferno_burn": 0.18,
  "inferno_boss_dps": 60.0,
  "inferno_time": 3.0,
  "inferno_kindling": 2.0,
  "head_range": 12.0,
  "head_damage": 0.5,
  "head_chain": 5,
  "head_time": 0.25,
  "head_arc": 0.9,
  "head_spin": 16.0,
  "head_trail": 0.02,
  "head_trail_colors": [
   "(1.0, 1.0, 1.0, 1.0)",
   "(0.5608, 0.8314, 1.0, 1.0)"
  ],
  "max_heads": 12,
  "ball_kills": 30,
  "ball_least": 8,
  "ball_store": 0.25,
  "ball_radius": [
   0.25,
   1.5
  ],
  "ball_speed": 12.0,
  "ball_time": 4.0,
  "ball_reach": 0.6,
  "ball_throw": 11.0,
  "ball_look": 20.0,
  "ball_fan_deg": 60.0,
  "ball_angles": [
   56.0,
   88.0
  ],
  "ball_distance": [
   1.6,
   2.6
  ],
  "ball_follow": 9.0,
  "last_stand_time": 3.0,
  "nose_interval": 3.0,
  "nose_damage": 45.0,
  "nose_range": 30.0,
  "nose_retry": 0.25,
  "nose_width": 0.08,
  "nose_time": 0.25,
  "nose_color": "(1.0, 0.12, 0.08, 1.0)",
  "pearl_rarity": "common",
  "devil_conversion": 1.0,
  "devil_kill": 0.01,
  "devil_elite": 0.05,
  "devil_max_rate": 0.06,
  "devil_boss_rate": 0.01,
  "devil_boss_time": 1.0
 },
 "SHOP": {
  "price_growth": 1.45,
  "wave_growth": 0.04,
  "specials": 3,
  "special_types": [
   "gadget",
   "deal",
   "tool",
   "bet"
  ],
  "reroll_price": 10,
  "reroll_step": 5,
  "path_prices": [
   40,
   120,
   300
  ],
  "extra_dash_prices": [
   40,
   60,
   90,
   135
  ],
  "path_section": "YOUR WEAPON",
  "path_news": "Santa has a new path for your weapon",
  "evolution_news": "Santa has a new evolution for your weapon",
  "path_news_afford": "Your weapon's next step is in Santa's shop",
  "old_weapon_candy": 60,
  "interact_radius": 3.0,
  "shutter_time": 0.8,
  "items": {
   "hot_cocoa": {
    "name": "Eggnog",
    "desc": "Heals you to full HP.",
    "type": "consumable",
    "price": 30,
    "heal_fraction": 1.0
   },
   "gingerbread_shield": {
    "name": "Gingerbread shield",
    "desc": "Absorbs the next 50 damage.",
    "type": "consumable",
    "price": 40,
    "shield": 50.0
   },
   "mystery_card": {
    "name": "Mystery card",
    "desc": "A free level-up: pick 1 of 3 cards (same odds as a level-up).",
    "type": "consumable",
    "price": 50
   },
   "greed": {
    "name": "Greed",
    "desc": "+20% XP from everything, for the rest of the run. Copies add up.",
    "cost": "Enemies +12% HP, +8% damage",
    "type": "consumable",
    "price": 40,
    "price_growth": 1.5,
    "xp": 0.2,
    "hp": 0.12,
    "damage": 0.08
   },
   "milk_and_cookies": {
    "name": "Milk & cookies",
    "desc": "An extra life: revive at 50% HP. Hold 1 at a time.",
    "type": "consumable",
    "price": 200,
    "revive_fraction": 0.5,
    "max_held": 1
   },
   "rocket_skates": {
    "name": "Rocket Skates",
    "desc": "A dash: 5 metres in a flash, on the ground or in the air, straight through elves. 1 charge, 6 s to come back; Santa sells more, up to 5. Only its start is safe from hits.",
    "type": "movement",
    "price": 35,
    "ability": "dash",
    "extra_name": "Extra Dash",
    "extra_desc": "One more dash charge, up to 5. They come back one at a time, 6 s each."
   },
   "slide_boots": {
    "name": "Slide Boots",
    "desc": "A snow slide: a burst of speed while you run. Jump out of it and it launches you. Land, jump once more, land and slide again to go even faster.",
    "type": "movement",
    "price": 35,
    "ability": "slide"
   },
   "disco_bell": {
    "name": "Disco Bell",
    "desc": "Elves within 10 m dance for 2 s. Bosses slow down by 20%.",
    "type": "gadget",
    "price": 60
   },
   "firework_crate": {
    "name": "Firework Crate",
    "desc": "8 rockets look for an enemy each: 150% of a basic elf's HP or 1 s of your shooting to everyone within 2 m, whichever is more.",
    "type": "gadget",
    "price": 75
   },
   "reindeer_whistle": {
    "name": "Reindeer Whistle",
    "desc": "A reindeer runs through the hall where you look and throws elves aside: 200% of a basic elf's HP or 3 s of your shooting, whichever is more.",
    "type": "gadget",
    "price": 80
   },
   "nutcracker_guard": {
    "name": "Nutcracker Guard",
    "desc": "A wooden soldier stands guard for 12 s. Twice a second he shoots the nearest elf: 40% of a basic elf's HP or 0.25 s of your shooting, whichever is more.",
    "type": "gadget",
    "price": 90
   },
   "glass_ornament": {
    "name": "Glass Ornament",
    "desc": "+35% damage for the rest of the run.",
    "cost": "-35% max HP",
    "type": "deal",
    "price": 60,
    "damage": 0.35,
    "max_hp": -0.35
   },
   "old_coat": {
    "name": "Santa's Old Coat",
    "desc": "+80 max HP for the rest of the run.",
    "cost": "-10% move speed",
    "type": "deal",
    "price": 50,
    "max_hp": 80.0,
    "move_speed": -0.1
   },
   "double_espresso": {
    "name": "Double Espresso",
    "desc": "+40% fire rate for the first 20 s of every wave.",
    "cost": "-10% fire rate after that",
    "type": "deal",
    "price": 50,
    "rate": 0.4,
    "time": 20.0,
    "late_rate": -0.1
   },
   "santas_iou": {
    "name": "Santa's IOU",
    "desc": "80 candy, right now.",
    "cost": "Twice as many elites next wave",
    "type": "deal",
    "price": 0,
    "candy": 80,
    "elites": 2.0
   },
   "card_copier": {
    "name": "Card Copier",
    "desc": "Choose a stat card you own and get another copy. Costs more every time.",
    "type": "tool",
    "price": 90,
    "price_growth": 1.6
   },
   "regift_box": {
    "name": "Regift Box",
    "desc": "Give one of your cards away and get a random other one of the same type.",
    "type": "tool",
    "price": 40
   },
   "naughty_list": {
    "name": "Naughty List",
    "desc": "Choose a card. It never shows up again in this run.",
    "type": "tool",
    "price": 25
   },
   "workshop_order": {
    "name": "Workshop Order",
    "desc": "Your next level-up shows only cards of your weapon.",
    "type": "tool",
    "price": 80
   },
   "second_opinion": {
    "name": "Second Opinion",
    "desc": "One reroll: press E on a level-up to swap its 3 cards for new ones. Hold up to 3.",
    "type": "tool",
    "price": 20,
    "max_held": 3
   },
   "mystery_sock": {
    "name": "Mystery Sock",
    "desc": "50% a lump of coal, 35% 50 candy, 12% a rare stat card, 3% a legendary.",
    "type": "bet",
    "price": 25,
    "odds": {
     "coal": 50,
     "candy": 35,
     "rare": 12,
     "legendary": 3
    },
    "candy": 50
   },
   "boss_bell": {
    "name": "Boss Bell",
    "desc": "The next boss wave brings a second boss: two at once. Beat them and pick 2 legendaries. Not in the Elf HQ.",
    "cost": "Two bosses, each with 75% of the boss's HP",
    "type": "bet",
    "price": 90,
    "hp": 1.5,
    "pair_share": 0.75,
    "legendaries": 2
   }
  }
 },
 "GIFT_ELF": {
  "spawn_chance": 0.025,
  "min_per_wave": 1
 },
 "PICKUPS": {
  "magnet": {
   "name": "North Pole Magnet",
   "weight": 25
  },
  "frozen_time": {
   "name": "Frozen Time",
   "weight": 20,
   "duration": 5.0
  },
  "sugar_rush": {
   "name": "Reindeer Fuel",
   "weight": 20,
   "duration": 8.0,
   "fire_rate_bonus": 1.0,
   "damage_bonus": 1.0
  },
  "avalanche": {
   "name": "Blizzard",
   "weight": 15,
   "radius": 15.0,
   "shake": 1.0,
   "hitstop": 0.12
  },
  "hot_cocoa": {
   "name": "Hot Cocoa",
   "weight": 15,
   "heal_fraction": 0.5
  },
  "gingerbread_shield": {
   "name": "Gingerbread Shield",
   "weight": 0,
   "shield": 50.0,
   "shield_fraction": 0.2,
   "icon": "res://sprites/shop/gingerbread_shield.png"
  },
  "candy_shower": {
   "name": "Candy Shower",
   "weight": 5,
   "amount": 15,
   "radius": 3.0
  }
 },
 "WAVES": {
  "start_delay": 3.0,
  "spawn_duration": 3.0,
  "intermission": 35.0,
  "announce_time": 2.5,
  "extra_spawn": 0.3,
  "clear_shake": 0.6,
  "clear_hitstop": 0.12,
  "clear_burst_radius": 18.0,
  "list": [
   {
    "title": "Wave 1: The elves have gone insane!",
    "max_alive": 7,
    "damage": 0.7,
    "enemies": {
     "elf": 25
    }
   },
   {
    "title": "Wave 2: Kamikaze elves!",
    "max_alive": 8,
    "hp": 1.0,
    "damage": 0.7,
    "enemies": {
     "elf": 35,
     "kamikaze_elf": 5
    }
   },
   {
    "title": "Wave 3: Paratroopers!",
    "max_alive": 9,
    "hp": 1.05,
    "damage": 0.7,
    "enemies": {
     "elf": 34,
     "kamikaze_elf": 5,
     "parachute_elf": 13,
     "torch_elf": 2
    }
   },
   {
    "title": "Wave 4: Crawlers!",
    "max_alive": 10,
    "hp": 1.1,
    "damage": 0.7,
    "enemies": {
     "elf": 35,
     "kamikaze_elf": 5,
     "parachute_elf": 10,
     "crawler_elf": 19,
     "torch_elf": 2
    }
   },
   {
    "title": "Wave 5: Everything they've got!",
    "max_alive": 17,
    "hp": 1.6,
    "damage": 1.3,
    "enemies": {
     "elf": 38,
     "kamikaze_elf": 13,
     "parachute_elf": 13,
     "crawler_elf": 24,
     "torch_elf": 3,
     "mortar_elf": 2
    }
   }
  ]
 },
 "ENDLESS": {
  "base_wave": 5,
  "quota_start": 1.5,
  "quota_growth": 0.045,
  "late_quota_from": 10,
  "late_quota_growth": 0.04,
  "hp_growth": 0.17,
  "damage_start": 1.2,
  "overtime_from": 21,
  "overtime_mult": 0.5,
  "overtime_title": "OVERTIME!",
  "overtime_hint": "Overtime: every wave is stronger than the last",
  "touch_cap": 0.85,
  "touch_cap_until": 25,
  "damage_growth": 0.11,
  "late_from": 15,
  "late_damage_start": 1.2,
  "late_hp_growth": 0.25,
  "late_damage_growth": 0.5,
  "mix_growth": 0.18,
  "speed_growth": 0.03,
  "speed_cap": 1.25,
  "max_alive_start": 30,
  "max_alive_growth": 1.0,
  "max_alive_cap": 40,
  "ramp": [
   0.25,
   0.65
  ],
  "xp_growth": 0.0,
  "candy_growth": 0.0,
  "kinds_from": {
   "mortar_elf": 8
  },
  "themes": [
   {
    "title": "Bomb squad!",
    "mix": {
     "kamikaze_elf": 2.0
    }
   },
   {
    "title": "Fire brigade!",
    "mix": {
     "torch_elf": 3.0
    }
   },
   {
    "title": "Air raid!",
    "mix": {
     "parachute_elf": 2.0
    }
   },
   {
    "title": "Artillery!",
    "mix": {
     "mortar_elf": 3.0
    }
   },
   {
    "title": "Crawl space!",
    "mix": {
     "crawler_elf": 2.0
    }
   },
   {
    "title": "The horde!",
    "mix": {}
   }
  ],
  "milestone_every": 5
 },
 "BOSS": {
  "name": "MAD RUDOLPH",
  "every_n_waves": 5,
  "order": [
   "rudolph",
   "frosty",
   "wormamentus",
   "mecha_santa"
  ],
  "both_from_wave": 25,
  "both_hp": 0.65,
  "both_at": "(0.0, 0.0, -15.0)",
  "entry_after": 0.5,
  "wave_quota_mult": 0.6,
  "trickle_max_alive": 9,
  "trickle_interval": 1.2,
  "max_hp": 8600.0,
  "hp_growth": 0.45,
  "damage_growth": 1.2,
  "speed": 2.5,
  "contact_damage": 10.0,
  "attack_range": 2.8,
  "attack_cooldown": 1.5,
  "contact_push": 7.0,
  "xp": 0,
  "candy_chance": 0.0,
  "candy_min": 0,
  "candy_max": 0,
  "phase2_at": 0.6,
  "enrage_at": 0.2,
  "phase2_speed_mult": 1.2,
  "gap": [
   0.4,
   0.8
  ],
  "phase2_gap": [
   0.3,
   0.6
  ],
  "nose_mult": 2.0,
  "stun_nose_mult": 3.0,
  "tough_rate": 0.0105,
  "tough_beyond": 0.25,
  "tough_beyond_nose": 0.5,
  "tough_window": 1.5,
  "tough_text_color": "(0.58, 0.6, 0.64, 1.0)",
  "tough_sound_volume_db": -1.0,
  "tough_sound_cooldown": 0.12,
  "kill_effect_fraction": 0.08,
  "freeze_slow": 0.8,
  "burst_reach": 1.2,
  "ally_blast_mult": 0.25,
  "double_charge_from_wave": 15,
  "antler_fire_amount": 12,
  "phase2_roar_time": 0.9,
  "wide_laser_from_wave": 20,
  "attacks": {
   "charge": {
    "weight": 3.0,
    "cooldown": 4.0,
    "phase": 1
   },
   "stomp": {
    "weight": 2.0,
    "cooldown": 5.0,
    "phase": 1
   },
   "bells": {
    "weight": 2.0,
    "cooldown": 6.0,
    "phase": 1
   },
   "laser": {
    "weight": 2.5,
    "cooldown": 8.0,
    "phase": 2
   },
   "herd": {
    "weight": 1.0,
    "cooldown": 14.0,
    "phase": 2
   }
  },
  "charge": {
   "scrapes": 2,
   "scrape_time": 0.45,
   "warning": 0.8,
   "speed": 18.0,
   "max_time": 4.0,
   "damage": 20.0,
   "push": 12.0,
   "hit_radius": 1.9,
   "stun": 1.2,
   "line_width": 2.6,
   "max_length": 60.0,
   "min_run": 1.0,
   "wall_dot": 0.5,
   "trail_spacing": 3.0,
   "blocked": 0.3,
   "double_warning": 0.5,
   "recoil": 0.35,
   "steer_deg": 15.0,
   "steer_rate": 5.0,
   "steer_share": 0.5,
   "line_lift": 0.08,
   "arena": [
    -29.5,
    29.5,
    -29.5,
    24.5
   ]
  },
  "stomp": {
   "rear_time": 0.7,
   "rings": 3,
   "ring_gap": 0.45,
   "recover": 0.7,
   "start_radius": 1.6,
   "speed": 8.0,
   "max_radius": 22.0,
   "width": 0.9,
   "thickness": 8.0,
   "lift": 0.12,
   "hit_height": 1.3,
   "damage": 18.0,
   "push": 5.0
  },
  "bells": {
   "ring_time": 0.7,
   "count": 7,
   "lead_count": 1,
   "lead_max": 6.0,
   "spread": [
    3.5,
    6.5
   ],
   "launch_gap": 0.08,
   "flight_time": 1.3,
   "arc_height": 6.0,
   "telegraph": 0.8,
   "shell": "jingle_bell",
   "ring_color": "(1.0, 0.1, 0.05, 1.0)",
   "blast_radius": 1.6,
   "blast_damage": 17.0,
   "blast_push": 4.0,
   "blast_fx_scale": 0.5
  },
  "laser": {
   "charge_time": 1.0,
   "sweep_time": 2.0,
   "sweep": 90.0,
   "wide_sweep": 180.0,
   "tick": 0.2,
   "tick_damage": 8.0,
   "hit_radius": 0.6,
   "range": 40.0,
   "head_pitch": 0.7,
   "beam_radius": 0.16,
   "chest_height": 1.2,
   "min_aim": 6.0
  },
  "herd": {
   "bellow_time": 0.8,
   "count": 4,
   "phase1_at": 0.75,
   "phase2_count": 6
  },
  "intro": {
   "flicker_time": 1.4,
   "drop_height": 11.0,
   "fall_time": 0.6,
   "roar_time": 1.6,
   "light_color": "(1.0, 0.12, 0.08, 1.0)",
   "flicker_speed": 18.0,
   "shake": 1.0,
   "hitstop": 0.1,
   "land_at": "(0.0, 0.0, 0.0)"
  },
  "death_time": 1.8,
  "reward": {
   "candy_pieces": 12,
   "candy_each": 5,
   "xp_orbs": 12,
   "xp_each": 8,
   "spread": 3.0,
   "attract_delay": 0.8
  },
  "nose_glow": {
   "idle": 1.0,
   "windup": 4.5,
   "stun": 2.5
  },
  "anim": {
   "steps_per_metre": 0.3,
   "gallop_swing": 1.0,
   "bob": 0.12,
   "breath": 0.025,
   "breath_rate": 1.4,
   "rear_angle": 0.6,
   "toss_angle": 0.45,
   "stagger_roll": 0.04,
   "stagger_rate": 7.0,
   "stun_wobble": 0.2,
   "stars_spin": 4.0,
   "turn_rate": 5.0,
   "charge_turn_rate": 10.0
  }
 },
 "XP_CURVE": {
  "base": 8.0,
  "growth": 1.18,
  "flat_from": 20,
  "flat_step": 19.0
 },
 "HEADSHOT": {
  "mult": 2.0,
  "kind_mult": {
   "crawler_elf": 1.5,
   "rudolph": 2.0,
   "frosty": 1.5,
   "mecha_santa": 2.0,
   "wormamentus": 1.5,
   "krampus_boss": 1.5
  },
  "weapons": [
   "gift_box",
   "gatling",
   "ray_gun"
  ],
  "assumed_rate": 0.35,
  "text_color": "(1.0, 0.66, 0.1, 1.0)",
  "sound_volume_db": -3.0,
  "sound_cooldown": 0.07
 },
 "VS_MOBILITY": {
  "mortar_elf": {
   "flight_time": 1.25,
   "telegraph": 0.62,
   "fire_interval": 11.0,
   "lead_max": 11.0,
   "volley_gap": 10.0,
   "late_every": 3,
   "late_share": 0.6
  },
  "torch_elf": {
   "lead": true,
   "lead_max": 7.0,
   "late_every": 3,
   "ahead": 1.5
  },
  "late_speed": 25.0,
  "charge": {
   "fast": 1.15,
   "steer_deg": 24.0,
   "steer_rate": 12.0,
   "early": 6.0,
   "follow_length": 14.0
  },
  "stomp": {
   "ring_gap": 1.15
  },
  "bells": {
   "lead_count": 1,
   "lead_gap": 0.4,
   "lead_max": 8.0
  },
  "laser": {
   "sweep_time": 1.15,
   "wide_sweep_time": 1.7
  },
  "circling": {
   "memory": 8.0,
   "turned": 150.0,
   "chance": 0.35,
   "ahead": 14.0
  }
 },
 "EVENTS": {
  "first_wave": 2,
  "start_after": 0.2,
  "min_player_distance": 12.0,
  "shop_distance": 9.0,
  "max_step": 0.35,
  "spots_compared": 6,
  "spot_tries": 150,
  "spread_memory": 3,
  "reward_pieces": 5,
  "anger": 0.055,
  "anger_max": 0.7,
  "rewards": {
   "card": "Free card",
   "rare_card": "Rare card",
   "weapon_card": "Weapon card + candy",
   "passive_card": "Passive card"
  },
  "types": {
   "toy_machine": {
    "script": "res://game/events/toy_machine.gd",
    "name": "Toy machine jammed!",
    "hint": "Stand in the ring to fix it",
    "won": "Machine fixed!",
    "lost": "The machine broke down",
    "reward": "card",
    "card_title": "TOY MACHINE",
    "weight": 10,
    "from_wave": 2,
    "time": 22.0,
    "clear_radius": 2.2,
    "marker_height": 3.0,
    "radius": 6.0,
    "hold": 12.0,
    "lured_share": 0.5,
    "lured_speed": 1.35,
    "lured_kinds": [
     "elf",
     "crawler_elf",
     "kamikaze_elf"
    ],
    "sound_every": 0.9,
    "color_out": "(1.0, 0.62, 0.12, 1.0)",
    "color_in": "(0.25, 1.0, 0.4, 1.0)"
   },
   "sleigh_drop": {
    "script": "res://game/events/sleigh_drop.gd",
    "name": "Sleigh drop!",
    "hint": "Grab the present before the elves carry it off",
    "won": "Present saved!",
    "lost": "The elves got the present",
    "weight": 10,
    "from_wave": 2,
    "time": 30.0,
    "clear_radius": 1.5,
    "marker_height": 2.8,
    "reward": "weapon_card",
    "card_title": "SLEIGH DROP",
    "candy": 15,
    "candy_per_wave": 3,
    "radius": 2.5,
    "color": "(1.0, 0.8, 0.2, 1.0)",
    "warning": 1.5,
    "fall_time": 0.5,
    "fall_height": 15.0,
    "touch": 1.9,
    "carriers": 2,
    "carrier_kinds": [
     "elf"
    ],
    "run_speed": 1.9,
    "carry_speed": 0.5,
    "grab": 1.4,
    "exit_min": 5.0,
    "exit_max": 10.0,
    "player_min": 20.0,
    "exit_radius": 2.0,
    "exit_color": "(1.0, 0.15, 0.1, 1.0)"
   },
   "power_cut": {
    "script": "res://game/events/power_cut.gd",
    "name": "Power cut!",
    "hint": "Restart the generator",
    "won": "Lights on!",
    "lost": "The lights came back",
    "weight": 10,
    "from_wave": 4,
    "time": 13.0,
    "clear_radius": 1.8,
    "marker_height": 2.6,
    "reward": "passive_card",
    "card_title": "POWER CUT",
    "radius": 2.6,
    "color": "(0.2, 0.8, 1.0, 1.0)",
    "flicker": 1.5,
    "back_time": 0.8,
    "reach": 2.6,
    "hold": 2.0,
    "stun_radius": 10.0,
    "stun": 2.0,
    "hum_every": 1.6
   },
   "candy_thief": {
    "script": "res://game/events/candy_thief.gd",
    "name": "Candy thief!",
    "hint": "Shoot it before it gets away",
    "won": "Thief caught!",
    "lost": "The thief got away",
    "reward": "rare_card",
    "card_title": "CANDY THIEF",
    "weight": 10,
    "from_wave": 2,
    "time": 20.0,
    "clear_radius": 0.8,
    "marker_height": 2.6
   }
  },
  "dark": {
   "ambient": 0.3,
   "ambient_color": "(0.32, 0.42, 0.85, 1.0)",
   "sky": "(0.05, 0.07, 0.16, 1.0)",
   "lamps": 0.12
  },
  "hud": {
   "width": 520.0,
   "font_size": 30,
   "hint_size": 22,
   "bar_height": 16.0,
   "icon": 64.0,
   "color": "(1.0, 0.8, 0.25, 1.0)",
   "won_color": "(0.5, 1.0, 0.55, 1.0)",
   "lost_color": "(0.8, 0.8, 0.85, 1.0)",
   "marker_margin": 90.0,
   "area_reached": 6.0,
   "marker_icon": 56.0,
   "end_time": 3.0,
   "reward_icon": 34.0
  }
 },
 "CURSE": {
  "from_break": 2,
  "chance": 0.5,
  "hp": 1.25,
  "quota": 1.2,
  "speed": 1.15,
  "hold": 1.0,
  "reach": 3.0,
  "look_distance": 9.0,
  "look_deg": 14.0,
  "look_height": 1.6,
  "spots": [
   "(8.5, 0.0, -14.0)",
   "(-8.5, 0.0, -14.0)",
   "(9.5, 0.0, 14.0)",
   "(-9.5, 0.0, 14.0)"
  ],
  "color": "(0.7, 1.0, 0.35, 1.0)",
  "sway_deg": 4.0,
  "sway_speed": 1.6,
  "text_size": 26
 },
 "AREA": {
  "path_time": 0.5,
  "path_reach": 0.5,
  "stuck_time": 1.0,
  "stuck_distance": 0.5,
  "detour_time": 2.5,
  "door_time": 2.6,
  "close_warning": 4.0,
  "ice_slide": 1.7
 },
 "ELITE": {
  "from_wave": 6,
  "chance_start": 0.07,
  "chance_growth": 0.015,
  "chance_max": 0.25,
  "kinds": {
   "elf": 1.0,
   "crawler_elf": 1.0,
   "parachute_elf": 0.7,
   "torch_elf": 0.7,
   "mortar_elf": 0.5
  },
  "hp_mult": 3.0,
  "damage_mult": 1.6,
  "speed_mult": 1.08,
  "size": 1.15,
  "xp_mult": 3.0,
  "candy_mult": 2.5,
  "knockback_mult": 0.5,
  "max_hit": 80.0
 },
 "FROSTY": {
  "name": "FROSTY THE EVIL",
  "max_hp": 18000.0,
  "tough_rate": 0.0085,
  "tough_beyond": 0.11,
  "hp_growth": 0.45,
  "damage_growth": 1.2,
  "speed": 0.0,
  "contact_damage": 8.0,
  "contact_push": 9.0,
  "attack_range": 0.8,
  "attack_cooldown": 1.2,
  "xp": 0,
  "candy_chance": 0.0,
  "candy_min": 0,
  "candy_max": 0,
  "head_mult": 1.5,
  "melt_mult": 1.5,
  "turn_rate": 2.5,
  "spot": "(0.0, 0.0, 0.0)",
  "balls": [
   {
    "radius": 1.3,
    "y": 1.15
   },
   {
    "radius": 0.95,
    "y": 3.1
   },
   {
    "radius": 0.68,
    "y": 4.53
   }
  ],
  "phases": [
   {
    "fire_interval": 1.4,
    "volley": 1
   },
   {
    "fire_interval": 1.0,
    "volley": 1
   },
   {
    "fire_interval": 0.7,
    "volley": 2
   }
  ],
  "first_shot": 1.0,
  "volley_gap": 0.18,
  "volley_spread": 2.5,
  "shot": {
   "flight_time": 0.7,
   "arc_height": 3.0,
   "telegraph": 0.6,
   "shell": "frosty_snowball",
   "ring_color": "(0.45, 0.8, 1.0, 1.0)",
   "blast_radius": 1.7,
   "blast_damage": 12.5,
   "blast_push": 4.0,
   "blast_fx_scale": 0.5,
   "snow": true
  },
  "toss": {
   "telegraph": 1.5,
   "speed": 22.0,
   "bounces": [
    7,
    8
   ],
   "shown_bounces": 3,
   "slowdown": 0.9,
   "min_speed": 11.0,
   "damage": 20.0,
   "push": 14.0,
   "hit_margin": 0.5,
   "line_width": 2.4,
   "max_leg": 70.0,
   "drop_time": 0.4,
   "shake": 0.5
  },
  "intro": {
   "rise_time": 1.4,
   "roar_time": 1.0
  },
  "death_time": 1.0,
  "bouncer": {
   "every": 6.0,
   "first": 4.0,
   "max_active": 3,
   "telegraph": 1.1,
   "spread": 25.0,
   "radius": 1.0,
   "speed": 13.0,
   "damage": 16.0,
   "push": 12.0,
   "hit_margin": 0.4,
   "hit_cooldown": 1.2
  }
 },
 "KRAMPUS": {
  "chances": [
   0.2,
   0.4,
   0.6,
   0.75
  ],
  "damage_penalty": 1.0,
  "apprentice_deals": 5,
  "apprentice_from_wave": 15,
  "give_back": 0.5,
  "give_back_text": "+%d MAX HP",
  "apprentice_question": "Become Krampus's apprentice?",
  "apprentice_yes": "FOLLOW HIM DOWN",
  "apprentice_no": "NOT NOW",
  "apprentice_subtitle": "Krampus has a new apprentice",
  "pacts": 3,
  "rarity": "rare",
  "value_mult": 3.0,
  "exclude": [
   "max_hp"
  ],
  "cost_fraction": 0.2,
  "cost_round": 5,
  "cost_min": 10,
  "min_max_hp": 40,
  "shop_markup": 1.15,
  "spot": "(0.0, 0.0, 20.0)",
  "facing": "(0.0, 0.0, -1.0)",
  "interact_radius": 3.2,
  "active_distance": 35.0,
  "breath": 0.02,
  "breath_rate": 0.35,
  "turn_max_deg": 50.0,
  "turn_speed": 3.0,
  "shake_rate": 2.2,
  "shake_deg": 22.0,
  "shake_near": 8.0,
  "appear_time": 0.45,
  "burst_radius": 3.0,
  "banner": "Krampus has come!",
  "hint": {
   "text": "Krampus offers a deal",
   "font_size": 34,
   "color": "(1.0, 0.3, 0.25, 1.0)",
   "above": 3.3,
   "arrow_size": 26.0,
   "margin": 110.0,
   "bob": 14.0,
   "bob_speed": 5.0,
   "text_time": 5.0,
   "text_fade": 0.6
  },
  "card_color": "(1.0, 0.18, 0.15, 1.0)"
 },
 "BOSS_POOL": {
  "rudolph": 1.0,
  "frosty": 1.0,
  "mecha_santa": 1.0,
  "wormamentus": 1.0
 },
 "MINIMAP": {
  "range": 25.0,
  "near": 8.0,
  "near_scale": 1.5,
  "update_frames": 4,
  "max_dots": 64,
  "size": 150.0,
  "left": 82.0,
  "top": 156.0,
  "margin": 9.0,
  "color": "(0.03, 0.05, 0.11, 0.55)",
  "border_color": "(0.75, 0.86, 1.0, 0.65)",
  "border": 2,
  "cells": 6,
  "player_size": 17.0,
  "player_color": "(1.0, 1.0, 1.0, 1.0)",
  "looks": [
   [
    1,
    11.0,
    "(1.0, 0.24, 0.2, 1.0)"
   ],
   [
    2,
    14.0,
    "(1.0, 0.6, 0.12, 1.0)"
   ],
   [
    3,
    15.0,
    "(1.0, 0.88, 0.3, 1.0)"
   ],
   [
    4,
    17.0,
    "(1.0, 0.24, 0.2, 1.0)"
   ],
   [
    1,
    15.0,
    "(1.0, 0.24, 0.2, 1.0)"
   ],
   [
    1,
    25.0,
    "(1.0, 0.12, 0.1, 1.0)"
   ],
   [
    5,
    17.0,
    "(0.45, 0.95, 1.0, 1.0)"
   ]
  ],
  "blink_time": 0.4,
  "blink_color": "(1.0, 1.0, 1.0, 1.0)"
 },
 "XP_SOURCES": {
  "multi_time": 1.0,
  "multi_kills": 3,
  "multi_start": 0.35,
  "multi_step": 0.03,
  "multi_max": 0.5,
  "multi_names": [
   "Triple kill",
   "Quad kill",
   "Penta kill"
  ],
  "streak_kills": 25,
  "streak_share": 0.5,
  "clean": 0.25,
  "wave_base": 6.0,
  "wave_growth": 3.0,
  "event": 0.3,
  "curse": 0.5,
  "boss": 1.0,
  "names": {
   "event": "Event won",
   "curse": "Curse beaten",
   "boss": "Boss beaten"
  },
  "popup": {
   "at": "(46.0, 30.0)",
   "font_size": 24,
   "line_height": 30.0,
   "lines": 3,
   "time": 2.2,
   "fade": 0.5,
   "color": "(0.55, 0.85, 1.0, 1.0)"
  }
 },
 "TWISTS": {
  "from_wave": 15,
  "always": {
   "17": "thin_ice"
  },
  "never": {
   "15": [
    "thin_ice"
   ],
   "16": [
    "thin_ice"
   ],
   "18": [
    "thin_ice"
   ]
  },
  "fade": 1.5,
  "types": {
   "double_elites": {
    "title": "Double elites!",
    "hint": "Twice as many elites",
    "elites": 2.0
   },
   "thin_ice": {
    "title": "Thin ice!",
    "hint": "The whole floor is slippery",
    "grip": 9.0,
    "floor_color": "(1.5, 2.2, 2.8, 1.0)",
    "floor_roughness": 0.15
   },
   "blackout": {
    "title": "Blackout!",
    "hint": "Watch for the glowing eyes"
   },
   "bomb_rain": {
    "title": "Bomb rain!",
    "hint": "Kamikaze elves drop by parachute",
    "extra": 0.12,
    "dropped": 0.7,
    "descent_speed": 2.0
   },
   "heavy_snow": {
    "title": "Heavy snow!",
    "hint": "You can't see far",
    "fog_density": 0.085,
    "fog_color": "(0.78, 0.84, 0.92, 1.0)"
   },
   "last_call": {
    "title": "Last call!",
    "hint": "Fewer elves, but faster",
    "speed": 1.15,
    "quota": 0.75
   }
  }
 },
 "DOORS": {
  "first": [
   0.2,
   1.0
  ],
  "every": [
   5.0,
   9.0
  ],
  "elves": [
   2,
   4
  ],
  "gap": 0.35,
  "lamp": 0.6,
  "swing": 0.3,
  "angle": 105.0,
  "open_max": 4.0,
  "shut_after": 0.9,
  "step_out": 0.75,
  "flash": 0.22,
  "lamp_colors": [
   "(0.2, 0.95, 0.4, 1.0)",
   "(1.0, 0.1, 0.07, 1.0)",
   "(1.0, 0.75, 0.3, 1.0)"
  ]
 },
 "MAX_HP_LIMIT": {
  "from": 300.0,
  "share": 0.5
 },
 "MECHA": {
  "name": "MECHA-SANTA",
  "max_hp": 8400.0,
  "hp_growth": 2.0,
  "damage_growth": 2.7,
  "speed": 0.0,
  "contact_damage": 9.0,
  "contact_push": 10.0,
  "attack_range": 0.6,
  "attack_cooldown": 1.0,
  "xp": 0,
  "candy_chance": 0.0,
  "candy_min": 0,
  "candy_max": 0,
  "core_mult": 2.0,
  "body_radius": 1.1,
  "body_height": 4.2,
  "core_at": "(0.0, 2.55, 0.62)",
  "phase2_at": 0.6,
  "phase3_at": 0.25,
  "spot": "(0.0, 0.0, 0.0)",
  "hover_height": [
   3.5,
   6.0
  ],
  "orbit": [
   9.0,
   16.0
  ],
  "boost_speed": [
   16.0,
   20.0,
   23.0
  ],
  "accel": [
   30.0,
   38.0,
   46.0
  ],
  "reposition_time": [
   1.6,
   2.6
  ],
  "arena_margin": 3.0,
  "frosty_room": 3.0,
  "frosty_push": 5.0,
  "turn_rate": 5.0,
  "bob": 0.18,
  "bob_rate": 2.2,
  "bank": 0.32,
  "pitch": 0.28,
  "servo_interval": 0.32,
  "servo_time": 0.08,
  "gaps": [
   [
    1.0,
    1.6
   ],
   [
    0.7,
    1.2
   ],
   [
    0.45,
    0.85
   ]
  ],
  "first_gap": 1.2,
  "attacks": {
   "missiles": {
    "weight": 3.0,
    "cooldown": 3.0,
    "phase": 1
   },
   "drop": {
    "weight": 2.0,
    "cooldown": 6.0,
    "phase": 1
   },
   "scan": {
    "weight": 1.4,
    "cooldown": 10.0,
    "phase": 1
   },
   "flame": {
    "weight": 2.0,
    "cooldown": 8.0,
    "phase": 1
   },
   "vacuum": {
    "weight": 1.3,
    "cooldown": 13.0,
    "phase": 1
   }
  },
  "vent_every": 4,
  "missiles": {
   "count": [
    6,
    8,
    10
   ],
   "marked_extra": 3,
   "launch_gap": 0.13,
   "hold": 0.5,
   "rise_time": 0.45,
   "rise_speed": 11.0,
   "spread": 0.7,
   "track_time": 1.1,
   "track_speed": 13.0,
   "turn_rate": 2.6,
   "marked_turn": 4.5,
   "dive_speed": 24.0,
   "miss": 2.2,
   "proximity": 1.1,
   "blast_radius": 2.1,
   "blast_damage": 11.5,
   "blast_push": 5.0,
   "max_life": 6.0,
   "ring_color": "(1.0, 0.15, 0.1, 1.0)",
   "ceiling": 9.0
  },
  "drop": {
   "height": 10.0,
   "rise_time": 0.7,
   "track_time": 1.5,
   "lock_time": 0.9,
   "fall_time": 0.28,
   "radius": 2.8,
   "damage": 20.0,
   "push": 11.0,
   "ground_time": 0.9,
   "follow_speed": 9.0,
   "ring_color": "(1.0, 0.35, 0.05, 1.0)",
   "shake": 0.8,
   "drops": [
    1,
    2,
    2
   ],
   "waves": 2,
   "wave_gap": 0.4,
   "wave": {
    "start_radius": 2.5,
    "speed": 9.0,
    "max_radius": 20.0,
    "width": 0.9,
    "thickness": 8.0,
    "lift": 0.12,
    "hit_height": 1.3,
    "damage": 14.0,
    "push": 5.0
   }
  },
  "scan": {
   "windup": 0.5,
   "sweep": 110.0,
   "sweep_time": 2.4,
   "half_angle": 14.0,
   "range": 45.0,
   "aim_height": 1.0,
   "color": "(0.25, 1.0, 0.35, 0.3)",
   "mark_text": "MARKED!",
   "mark_color": "(0.35, 1.0, 0.4, 1.0)"
  },
  "flame": {
   "distance": 6.0,
   "height": 1.8,
   "approach_time": 1.2,
   "windup": 1.0,
   "spray_time": 2.2,
   "range": 10.0,
   "width": 3.4,
   "turn_rate": 0.4,
   "tick": 0.2,
   "tick_damage": 7.0,
   "patches": 2,
   "line_width": 3.4
  },
  "vacuum": {
   "windup": 0.6,
   "pull_time": 3.2,
   "pull": 2.7,
   "range": 26.0,
   "grab_radius": 2.4,
   "damage": 18.0,
   "push": 14.0,
   "height": 2.6,
   "suck_every": 0.1,
   "suck_speed": 14.0
  },
  "steal_return": 2.0,
  "vent": {
   "land_time": 0.35,
   "vent_time": 2.6,
   "reboot_time": 0.7,
   "hide_rate": 0.03,
   "hide_beyond": 0.4
  },
  "intro": {
   "flicker_time": 1.2,
   "descend_time": 1.4,
   "drop_height": 11.0,
   "power_time": 1.6,
   "light_color": "(1.0, 0.2, 0.05, 1.0)",
   "flicker_speed": 18.0
  },
  "death_time": 2.0,
  "glow": {
   "visor": 1.0,
   "off": 0.0,
   "furnace_idle": 0.35,
   "furnace_hot": 1.0
  },
  "flame_flicker": 0.25,
  "flame_boost": 1.8
 },
 "WORM": {
  "name": "WORMAMENTUS",
  "max_hp": 41000.0,
  "tough_rate": 0.0085,
  "tough_beyond": 0.11,
  "hp_growth": 0.45,
  "damage_growth": 1.2,
  "speed": 0.0,
  "contact_damage": 9.0,
  "contact_push": 8.0,
  "contact_reach": 1.1,
  "attack_cooldown": 1.0,
  "xp": 0,
  "candy_chance": 0.0,
  "candy_min": 0,
  "candy_max": 0,
  "star_mult": 1.5,
  "scale": 1.4,
  "phase2_at": 0.6,
  "phase3_at": 0.25,
  "spot": "(0.0, 0.0, 0.0)",
  "segments": 18,
  "spacing": 1.0,
  "ornament_colors": [
   "red",
   "blue",
   "gold",
   "green",
   "red",
   "gold",
   "blue",
   "red",
   "green"
  ],
  "ornament_share": 0.01,
  "pop_damage": 0.03,
  "pop_window": 3.0,
  "pop_again": 0.4,
  "pop_radius": 3.0,
  "pop_elf_damage": 120.0,
  "pop_player_damage": 8.0,
  "pop_chain": 0.25,
  "depth": 3.0,
  "head_radius": 0.85,
  "link_radius": 0.55,
  "ornament_radius": 0.62,
  "ambush": {
   "speed": [
    9.0,
    12.0,
    14.0
   ],
   "strike_range": 3.5,
   "max_time": 5.0,
   "warning": 1.0,
   "radius": 1.8,
   "damage": 20.0,
   "push": 9.0,
   "rise_time": 0.35,
   "ring_color": "(1.0, 0.35, 0.1, 1.0)",
   "count": [
    2,
    2,
    3
   ]
  },
  "rear": {
   "height": 4.6,
   "lean": 4.0,
   "sway": 0.5,
   "sway_rate": 1.6,
   "time": 0.6
  },
  "surface_attacks": [
   2,
   2,
   3
  ],
  "attacks": {
   "bombs": {
    "weight": 3.0,
    "phase": 1
   },
   "brood": {
    "weight": 1.2,
    "phase": 1
   },
   "sweep": {
    "weight": 2.0,
    "phase": 1
   },
   "fuse": {
    "weight": 2.0,
    "phase": 2
   },
   "lights": {
    "weight": 1.6,
    "phase": 2
   }
  },
  "noose_chance": 0.55,
  "bombs": {
   "rattle": 0.6,
   "count": [
    5,
    6,
    7
   ],
   "spread": [
    2.5,
    6.0
   ],
   "flight_time": 0.9,
   "arc_height": 5.0,
   "fuse": 0.95,
   "types": {
    "red": 0.45,
    "blue": 0.25,
    "gold": 0.3
   },
   "after": 0.6,
   "red": {
    "radius": 2.4,
    "damage": 20.0,
    "push": 6.0,
    "ring": "(1.0, 0.15, 0.1, 1.0)"
   },
   "blue": {
    "radius": 2.6,
    "damage": 13.0,
    "push": 3.0,
    "slow": -0.4,
    "slow_time": 2.0,
    "ring": "(0.35, 0.75, 1.0, 1.0)"
   },
   "gold": {
    "radius": 2.0,
    "damage": 16.0,
    "push": 4.0,
    "cluster": 3,
    "cluster_spread": 2.2,
    "ring": "(1.0, 0.8, 0.2, 1.0)"
   },
   "mini": {
    "radius": 1.4,
    "damage": 11.0,
    "push": 3.0,
    "fuse": 0.45,
    "flight_time": 0.45,
    "arc_height": 2.0
   }
  },
  "brood": {
   "rattle": 0.5,
   "count": [
    3,
    3,
    4
   ],
   "spread": [
    4.0,
    8.0
   ],
   "fuse": 1.3,
   "ring": "(0.4, 1.0, 0.35, 1.0)"
  },
  "sweep": {
   "warning": 0.9,
   "radius": 7.0,
   "height": 0.75,
   "turn": 330.0,
   "time": 1.7,
   "hit_reach": 1.0,
   "hit_segments": 4,
   "jump_height": 0.35,
   "grace": 1.5,
   "damage": 20.0,
   "push": 9.0,
   "ring_color": "(1.0, 0.2, 0.1, 1.0)"
  },
  "fuse": {
   "warning": 0.9,
   "length": 16.0,
   "width": 3.0,
   "speed": 18.0,
   "step": 0.09,
   "radius": 2.1,
   "damage": 20.0,
   "push": 5.0
  },
  "noose": {
   "from": 9.0,
   "to": 3.6,
   "time": 3.0,
   "follow": 1.5,
   "warning": 0.6,
   "blasts": 10,
   "damage": 20.0,
   "push": 8.0,
   "ring_color": "(1.0, 0.1, 0.1, 1.0)"
  },
  "lights": {
   "hop": 5.0,
   "arch": 3.2,
   "speed": 12.0,
   "charge": 1.0,
   "zap": 1.1,
   "tick": 0.2,
   "tick_damage": 12.0,
   "reach": 0.9,
   "beam_radius": 0.12
  },
  "dive": {
   "distance": 8.0,
   "time": 0.9,
   "under": 0.7
  },
  "mound": {
   "puff_every": 0.12
  },
  "intro": {
   "flicker_time": 1.2,
   "rumble_time": 1.6,
   "rise_time": 0.6,
   "roar_time": 1.2,
   "light_color": "(0.3, 1.0, 0.4, 1.0)",
   "flicker_speed": 16.0
  },
  "death_time": 2.4
 },
 "STARTING_WEAPONS": {
  "gift_box": "Quick, steady throws. Aim for heads.",
  "gatling": "Hold to spray fast little shots.",
  "bazooka": "One big ball, one big blast.",
  "ray_gun": "Charge up, hit a whole line at once.",
  "coal_bomb": "Lob bombs, blow up the crowd."
 },
 "FROST_ZONE": {
  "duration": 3.0,
  "radius_mult": 1.0,
  "lift": 0.05,
  "fade_time": 0.5,
  "grow_time": 0.17,
  "calm_after": 0.4,
  "calm_time": 0.25,
  "calm_fill": 0.05,
  "calm_lines": 0.1,
  "edge_width": 0.03,
  "edge": 0.75,
  "height": 2.0,
  "slow_mult": 0.4,
  "slow_linger": 0.4,
  "tick": 0.25
 },
 "EMBERS": {
  "duration": 4.0,
  "radius": 3.0,
  "linger": 0.75,
  "spread_radius": 2.5,
  "spread_time": 3.0
 },
 "SHOTS": {
  "bounce_range": 8.0,
  "roll_speed": 7.0,
  "wide_from": 0.3,
  "roll_time": 0.45,
  "blast_sound_gap": 0.06,
  "lurk_time": 4.0,
  "lurk_most": 3,
  "lurk_hiss": 0.9
 },
 "ENDING": {
  "wave": 20,
  "delay": 3.0,
  "patience": 10.0,
  "resume_delay": 0.5,
  "input_delay": 0.5,
  "layer": 32,
  "backdrop": "(0.02, 0.05, 0.12, 0.86)",
  "title": "YOU WON!",
  "title_size": 150,
  "subtitle": "Good job! The factory is safe again.",
  "subtitle_size": 46,
  "santa_size": 34,
  "santa_color": "(1.0, 0.82, 0.45, 1.0)",
  "stats_size": 36,
  "button_size": "(720.0, 88.0)",
  "button_font": 50,
  "confetti": [
   "(0.95, 0.2, 0.25, 1.0)",
   "(1.0, 0.8, 0.25, 1.0)",
   "(0.3, 0.85, 0.4, 1.0)",
   "(0.35, 0.75, 1.0, 1.0)"
  ],
  "confetti_amount": 110,
  "confetti_scale": [
   0.4,
   1.1
  ],
  "confetti_time": 7.0,
  "confetti_speed": [
   120.0,
   230.0
  ]
 },
 "HQ": {
  "phone_spot": "(-16.0, 0.0, 0.0)",
  "phone_facing": "(1.0, 0.0, 0.0)",
  "interact_radius": 2.6,
  "ring_every": 2.4,
  "ring_volume_db": -4.0,
  "choice_question": "Corporate wants to see you.",
  "choice_go": "GO TO THE ELF HQ",
  "choice_stay": "KEEP PLAYING",
  "choice_layer": 33,
  "choice_input_delay": 0.4,
  "phone_hint": {
   "text": "The phone is ringing",
   "font_size": 34,
   "color": "(0.75, 0.85, 1.0, 1.0)",
   "above": 3.2,
   "arrow_size": 26.0,
   "margin": 110.0,
   "bob": 14.0,
   "bob_speed": 5.0,
   "text_time": 6.0,
   "text_fade": 0.6
  },
  "start_delay": 4.0,
  "banner": "The Elf HQ: wreck their machines!",
  "machines": [
   "shredder",
   "boiler",
   "press",
   "mainframe",
   "tower"
  ],
  "machine_hp": 2100.0,
  "machine_drops": {
   "hot_cocoa": 1.0,
   "gingerbread_shield": 1.0
  },
  "drop_spread": [
   1.1,
   2.6
  ],
  "drop_free": 0.55,
  "damage_mult": 0.25,
  "hitbox_grow": 0.15,
  "sky": {
   "rooms": {
    "background": "(0.1, 0.13, 0.27, 1.0)",
    "ambient": "(0.86, 0.84, 0.95, 1.0)",
    "energy": 0.62,
    "fog": "(0.3, 0.34, 0.5, 1.0)",
    "fog_density": 0.004
   },
   "roof": {
    "background": "(0.1, 0.13, 0.3, 1.0)",
    "ambient": "(0.7, 0.76, 1.0, 1.0)",
    "energy": 0.85,
    "fog": "(0.2, 0.25, 0.48, 1.0)",
    "fog_density": 0.006
   }
  },
  "rooms": {
   "check_every": 0.1,
   "margin": 1.5
  },
  "look": {
   "near": 26.0,
   "smoke_below": 0.66,
   "fire_below": 0.33,
   "smoke_every": 0.8,
   "fire_every": 0.45,
   "sparks_every": 1.3,
   "topple_time": 1.1,
   "topple_rest": 0.5,
   "topple_sink": 0.7,
   "topple_shake": 0.6
  },
  "breakables": {
   "pool": 48,
   "time": 1.3,
   "speed": 2.4,
   "spin": 9.0,
   "gravity": 12.0,
   "volume_db": -12.0,
   "mug_colors": [
    "(0.1, 0.5, 0.18, 1.0)",
    "(0.8, 0.1, 0.1, 1.0)"
   ],
   "crt": {
    "reach": 0.75,
    "middle": "(0.0, 0.33, 0.0)",
    "pieces": 6,
    "size": 0.2,
    "colors": [
     "(0.85, 0.8, 0.65, 1.0)",
     "(0.1, 0.35, 0.9, 1.0)",
     "(0.1, 0.1, 0.14, 1.0)"
    ]
   },
   "mug": {
    "reach": 0.45,
    "middle": "(0.0, 0.08, 0.0)",
    "pieces": 3,
    "size": 0.07,
    "colors": [
     "(1.0, 1.0, 1.0, 1.0)",
     "(0.35, 0.18, 0.1, 1.0)"
    ]
   },
   "cooler": {
    "reach": 0.8,
    "middle": "(0.0, 1.0, 0.0)",
    "pieces": 6,
    "size": 0.18,
    "colors": [
     "(0.35, 0.7, 1.0, 1.0)",
     "(1.0, 1.0, 1.0, 1.0)"
    ]
   }
  },
  "wreck_shake": 0.8,
  "wreck_burst": 4.0,
  "boss_when_left": 2,
  "boss_spot": "(-16.0, 0.0, 0.0)",
  "boss_spot_open": "(0.0, 0.0, 0.0)",
  "boss_arena": [
   -23.0,
   23.0,
   -20.0,
   20.0
  ],
  "floor_ray_up": 4.0,
  "end_delay": 1.5,
  "machine_hint": {
   "text": "Wreck the machines",
   "font_size": 34,
   "color": "(0.75, 0.5, 1.0, 1.0)",
   "above": 4.5,
   "arrow_size": 26.0,
   "margin": 110.0,
   "bob": 14.0,
   "bob_speed": 5.0,
   "text_time": 6.0,
   "text_fade": 0.6
  },
  "hint_every": 0.5,
  "bar": {
   "above": 0.6,
   "range": 45.0,
   "check_every": 0.15,
   "size": "(130.0, 14.0)",
   "border": 3.0,
   "near": 10.0,
   "min_scale": 0.55,
   "fill": "(0.75, 0.5, 1.0, 1.0)",
   "low": "(1.0, 0.3, 0.35, 1.0)",
   "back": "(0.08, 0.04, 0.1, 0.85)"
  },
  "office_hint": {
   "text": "The manager's office",
   "font_size": 34,
   "color": "(0.55, 0.9, 0.45, 1.0)",
   "above": 3.4,
   "arrow_size": 26.0,
   "margin": 110.0,
   "bob": 14.0,
   "bob_speed": 5.0,
   "text_time": 6.0,
   "text_fade": 0.6
  },
  "office_door_hint": "(0.0, 0.0, 21.0)",
  "office_inside": 22.2,
  "end_subtitle": "The revolution has come to an end",
  "betrayal_subtitle": "Santa has been dethroned",
  "deal_question": "Turn against Santa?",
  "deal_loyal": "STAY LOYAL",
  "deal_betray": "BETRAY SANTA",
  "betrayal_spot": "(0.0, 0.0, -11.0)",
  "betrayal_hint": {
   "text": "Shoot Santa",
   "seconds": 6.0
  },
  "roof_hint": {
   "text": "Follow him to the roof",
   "font_size": 34,
   "color": "(0.55, 0.9, 0.45, 1.0)",
   "above": 3.0,
   "arrow_size": 26.0,
   "margin": 110.0,
   "bob": 14.0,
   "bob_speed": 5.0,
   "text_time": 6.0,
   "text_fade": 0.6
  },
  "stairs_hint": "(5.75, 0.0, 27.5)"
 },
 "WEAPON_CARDS": {
  "max_hits_waiting": 80,
  "lucky_freeze": 1.0,
  "lucky_damage": 3.0,
  "lucky_look": "heavy_present",
  "roll_per_hit": 0.02,
  "roll_miss": 0.5,
  "air_from": 15.0,
  "return_share": 0.75,
  "return_reach": 0.9,
  "bank_damage": 1.5,
  "bank_speed": 0.9,
  "wish_bonus": 0.01,
  "wish_most": 0.25,
  "wish_time": 12.0,
  "wish_range": 16.0,
  "wish_mark": {
   "lift": 0.35,
   "size": 1.0,
   "far_size": 0.11,
   "spin": 1.2,
   "bob": 0.06
  },
  "unwrapped_mult": 1.2,
  "unwrapped_time": 4.0,
  "gold": "(1.0, 0.8235, 0.2902, 1.0)",
  "giving_chance": 0.08,
  "giving_links": 5,
  "giving_range": 25.0,
  "giving_speed": 22.0,
  "jaw_damage": 4.0,
  "jaw_push": 10.0,
  "jaw_size": 2.0,
  "jaw_look": "candy_coma",
  "sugar_per_hit": 0.02,
  "sugar_time": 2.0,
  "sugar_most": 0.5,
  "sugar_boss_most": 0.1,
  "heat_fire": 4.0,
  "heat_jam": 8.0,
  "heat_warn": 6.5,
  "heat_cool": 4.0,
  "jam_time": 1.5,
  "heat_vibrate": 0.006,
  "heat_color": "(1.0, 0.3608, 0.5255, 1.0)",
  "heat_puff": 0.12,
  "dig_delay": 1.0,
  "dig_speed": 0.3,
  "dig_rate": 1.3,
  "dig_guard": 0.8,
  "licks": 20,
  "lick_shots": 10.0,
  "copter_fall": 1.2,
  "copter_lift": 3.2,
  "copter_height": 4.0,
  "copter_time": 3.0,
  "copter_down": 0.5,
  "spin_from": 3.0,
  "spin_count": 12,
  "twin_damage": 0.4,
  "twin_range": 40.0,
  "twin_look_every": 0.2,
  "twin_most": 45,
  "twin_cone": 0.55,
  "storm_every": 400,
  "storm_time": 4.0,
  "storm_radius": 5.0,
  "storm_seconds": 3.0,
  "storm_tick": 0.25,
  "storm_height": 7.0,
  "storm_colors": [
   "(1.0, 0.3608, 0.5255, 1.0)",
   "(1.0, 1.0, 1.0, 1.0)",
   "(0.4902, 1.0, 0.3529, 1.0)"
  ],
  "splat_least": 3.0,
  "splat_reach": 0.5,
  "jump_near": 2.5,
  "jump_speed": 8.5,
  "jump_below": 3.0,
  "slam_radius": 3.0,
  "slam_damage": 0.5,
  "slam_push": 8.0,
  "perfect_time": 0.25,
  "perfect_damage": 1.4,
  "perfect_color": "(1.0, 0.95, 0.55, 0.75)",
  "load_most": 3,
  "load_spread": 7.0,
  "strike_range": 8.0,
  "strike_reach": 1.2,
  "strike_damage": 0.5,
  "strike_speed": 16.0,
  "strike_push": 9.0,
  "strike_throw": 14.0,
  "drift_most": 10,
  "drift_time": 10.0,
  "drift_near": 6.0,
  "drift_radius": 2.5,
  "drift_damage": 0.3,
  "globe_every": 6,
  "globe_time": 4.0,
  "globe_radius": 4.0,
  "globe_pull": 5.0,
  "globe_calm": 0.6,
  "line_most": 6,
  "bite_time": 3.0,
  "bite_tick": 0.5,
  "cold_most": 0.45,
  "breath_time": 1.5,
  "breath_damage": 2.0,
  "breath_walk": 0.5,
  "ice_time": 4.0,
  "ice_slow": 0.5,
  "ice_width": 1.1,
  "ice_most": 6,
  "ice_tick": 0.2,
  "ice_color": "(0.5608, 0.8902, 1.0, 1.0)",
  "prism_damage": 0.4,
  "prism_range": 12.0,
  "prism_deg": 35.0,
  "prism_reach": 0.6,
  "lights_time": 1.5,
  "lights_tick": 0.25,
  "lights_damage": 0.15,
  "soot_time": 4.0,
  "soot_most": 0.4,
  "soot_boss": 0.5,
  "burn_step": 0.5,
  "burn_most": 3.0,
  "stick_time": 1.0,
  "stick_damage": 1.4,
  "mines_most": 5,
  "mine_reach": 2.0,
  "chain_links": 5,
  "chain_grow": 1.2,
  "chain_delay": 0.08,
  "train_every": 12.0,
  "train_speed": 18.0,
  "train_range": 40.0,
  "train_reach": 1.7,
  "train_push": 11.0,
  "train_bombs": 4,
  "train_gap": 5.0,
  "volcano_blasts": 3,
  "volcano_near": 3.0,
  "volcano_within": 3.0,
  "volcano_time": 5.0,
  "volcano_every": 0.4,
  "volcano_reach": 8.0,
  "volcano_damage": 0.5,
  "volcano_fly": 0.35,
  "green_fire": "(0.4902, 1.0, 0.3529, 1.0)"
 },
 "MANAGER": {
  "name": "THE ELF MANAGER",
  "max_hp": 6500.0,
  "tough_rate": 0.0085,
  "tough_beyond": 0.11,
  "phase1_end": 0.0,
  "speed": 3.4,
  "route_speed": 4.2,
  "route_timeout": 14.0,
  "contact_damage": 6.0,
  "attack_range": 2.2,
  "attack_cooldown": 1.1,
  "contact_push": 8.0,
  "xp": 0,
  "candy_chance": 0.0,
  "candy_min": 0,
  "candy_max": 0,
  "office_spot": "(0.0, 0.0, 31.2)",
  "office_facing": "(0.0, 0.0, -1.0)",
  "floor_spot": "(0.0, 0.0, 14.0)",
  "stairs_spot": "(5.75, 0.0, 29.0)",
  "gap": [
   0.15,
   0.45
  ],
  "intro_roar": 0.8,
  "turn_rate": 6.0,
  "attacks": {
   "charge": {
    "weight": 3.0,
    "cooldown": 2.5
   },
   "slam": {
    "weight": 2.0,
    "cooldown": 3.5
   },
   "memos": {
    "weight": 2.5,
    "cooldown": 2.8
   },
   "interns": {
    "weight": 1.0,
    "cooldown": 9.0
   }
  },
  "charge": {
   "aim_time": 0.4,
   "warning": 0.8,
   "speed": 16.0,
   "max_time": 3.5,
   "damage": 9.0,
   "push": 12.0,
   "hit_radius": 1.7,
   "stun": 1.4,
   "line_width": 2.2,
   "max_length": 40.0,
   "min_run": 2.0,
   "line_lift": 0.08
  },
  "slam": {
   "rear_time": 0.6,
   "rings": 3,
   "ring_gap": 1.15,
   "recover": 0.6,
   "start_radius": 1.4,
   "speed": 8.0,
   "max_radius": 20.0,
   "width": 0.9,
   "thickness": 8.0,
   "lift": 0.12,
   "hit_height": 1.3,
   "damage": 6.0,
   "push": 5.0,
   "hop": 5.0
  },
  "memos": {
   "wind_time": 0.5,
   "count": 7,
   "spread": [
    2.5,
    6.0
   ],
   "launch_gap": 0.15,
   "lead_max": 6.0,
   "flight_time": 1.2,
   "arc_height": 5.5,
   "telegraph": 0.85,
   "shell": "coal_shell",
   "ring_color": "(1.0, 0.25, 0.1, 1.0)",
   "blast_radius": 1.8,
   "blast_damage": 6.0,
   "blast_push": 4.0,
   "blast_fx_scale": 0.5,
   "recover": 0.3
  },
  "interns": {
   "call_time": 0.8,
   "count": 6,
   "max_alive": 12,
   "recover": 0.4
  }
 },
 "DELUXE": {
  "name": "ELF MANAGER DELUXE",
  "max_hp": 11000.0,
  "tough_rate": 0.0035,
  "tough_beyond": 0.1,
  "stages": [
   0.667,
   0.333
  ],
  "scale": 9.4,
  "head_radius": 2.7,
  "face_radius": 1.4,
  "face_offset": 1.3,
  "rise_time": 3.5,
  "rise_depth": 15.0,
  "intro_roar": 1.0,
  "turn_rate": 2.5,
  "speed": 0.49,
  "gap": [
   0.25,
   0.6
  ],
  "deck": [
   -23.5,
   23.5,
   -20.5,
   20.5
  ],
  "attacks": {
   "glare": {
    "weight": 3.0,
    "cooldown": 3.5
   },
   "bombs": {
    "weight": 3.0,
    "cooldown": 3.0
   },
   "interns": {
    "weight": 1.5,
    "cooldown": [
     10.0,
     8.0,
     6.0
    ]
   },
   "evict": {
    "weight": 2.5,
    "cooldown": [
     99.0,
     7.0,
     6.0
    ]
   }
  },
  "evict": {
   "quarters": [
    1,
    1,
    2
   ],
   "warning": 2.5,
   "walk_speed": 3.2,
   "margin": 0.5,
   "damage": 14.0,
   "push": 10.0,
   "camp_radius": 4.0,
   "camp_time": 5.0,
   "sign": "EVICTION NOTICE",
   "sign_size": 220,
   "sign_height": 3.5,
   "sign_color": "(1.0, 0.25, 0.2, 1.0)",
   "blasts": 4,
   "line_lift": 0.1,
   "recover": 0.6
  },
  "immune_text": "IMMUNE",
  "immune_every": 0.5,
  "chase": {
   "climb_time": 1.6,
   "hop_height": 4.0,
   "time": 12.0,
   "speed": 4.6,
   "body_radius": 2.9,
   "body_height": 9.4,
   "bomb_every": 1.6,
   "volley": 3,
   "ahead": 3.0,
   "volley_spread": 2.0,
   "contact_damage": 7.0,
   "contact_cooldown": 1.0,
   "contact_push": 12.0,
   "rail_gap": 0.5
  },
  "glare": {
   "spokes": [
    4,
    12,
    20
   ],
   "line_width": [
    2.4,
    1.6,
    1.2
   ],
   "hit_radius": [
    1.5,
    1.0,
    0.8
   ],
   "spread": 20.0,
   "warning": 0.8,
   "rake_time": 0.55,
   "recover": 0.3,
   "rail_margin": 0.6,
   "line_lift": 0.08,
   "damage": 10.0,
   "beam_radius": 0.3
  },
  "bombs": {
   "count": [
    7,
    11,
    15
   ],
   "launch_gap": [
    0.22,
    0.18,
    0.15
   ],
   "spread": [
    [
     3.0,
     7.0
    ],
    [
     3.0,
     8.5
    ],
    [
     3.0,
     10.0
    ]
   ],
   "wind_time": 0.5,
   "lead_max": 7.0,
   "flight_time": 1.4,
   "arc_height": 7.0,
   "telegraph": 0.9,
   "shell": "coal_shell",
   "ring_color": "(1.0, 0.25, 0.1, 1.0)",
   "blast_radius": 2.0,
   "blast_damage": 7.0,
   "blast_push": 5.0,
   "blast_fx_scale": 0.6,
   "recover": 0.8,
   "shockwave": {
    "start_radius": 0.6,
    "speed": 7.0,
    "max_radius": 9.0,
    "width": 0.9,
    "thickness": 6.0,
    "lift": 0.12,
    "hit_height": 1.3,
    "damage": 5.0,
    "push": 4.0
   }
  },
  "interns": {
   "elves": [
    3,
    5,
    7
   ],
   "kamikazes": [
    3,
    4,
    6
   ],
   "max_alive": [
    12,
    16,
    22
   ],
   "call_time": 1.0,
   "recover": 0.4
  },
  "death_time": 3.5,
  "death_blast_every": 0.35
 },
 "GADGETS": {
  "hq_cooldown": 45.0,
  "gap": 1.0,
  "disco_bell": {
   "radius": 10.0,
   "time": 2.0,
   "boss_slow": 0.8,
   "colors": [
    "(1.0, 0.4157, 0.8353, 1.0)",
    "(0.4157, 0.8784, 1.0, 1.0)",
    "(0.6157, 1.0, 0.4157, 1.0)"
   ]
  },
  "firework_crate": {
   "rockets": 8,
   "gap": 0.12,
   "radius": 2.0,
   "range": 45.0,
   "speed": 26.0,
   "push": 5.0,
   "show": 1.6,
   "ahead": 2.2,
   "turn": 35.0,
   "colors": [
    "(1.0, 0.4157, 0.8353, 1.0)",
    "(0.4157, 0.8784, 1.0, 1.0)",
    "(0.6157, 1.0, 0.4157, 1.0)",
    "(0.7882, 0.6275, 1.0, 1.0)"
   ]
  },
  "reindeer_whistle": {
   "speed": 15.0,
   "reach": 1.7,
   "push": 14.0,
   "range": 60.0
  },
  "nutcracker_guard": {
   "time": 12.0,
   "every": 0.5,
   "range": 30.0,
   "ahead": 2.6,
   "turn": 32.0,
   "color": "(0.749, 0.9373, 1.0, 1.0)"
  }
 },
 "SANTA_BOSS": {
  "name": "SANTA CLAUS",
  "max_hp": 12000.0,
  "phase1_end": 0.4,
  "tough_rate": 0.004,
  "tough_beyond": 0.1,
  "xp": 0,
  "candy_chance": 0.0,
  "candy_min": 0,
  "candy_max": 0,
  "speed": 0.0,
  "contact_damage": 0.0,
  "attack_range": 0.0,
  "attack_cooldown": 1.0,
  "scale": 1.25,
  "waist": 1.1,
  "head": 1.86,
  "head_radius": 0.42,
  "boxes": {
   "south": {
    "at": "(0.0, 0.0, -20.5)",
    "colour": "blue"
   },
   "north": {
    "at": "(0.0, 0.0, 19.5)",
    "colour": "gold"
   },
   "east": {
    "at": "(25.5, 0.0, 0.0)",
    "colour": "red"
   },
   "west": {
    "at": "(-25.5, 0.0, 0.0)",
    "colour": "green"
   }
  },
  "attacks": {
   "hohoho": 3.0,
   "presents": 3.0,
   "list": 1.5,
   "refund": 1.5
  },
  "per_pop": 2,
  "combo_gap": 0.2,
  "first_box": "south",
  "box_appear": 0.45,
  "booth_hop": {
   "time": 1.1,
   "height": 3.5
  },
  "stages": [
   0.8,
   0.6
  ],
  "tell": [
   0.8,
   0.65,
   0.5
  ],
  "inside": [
   0.5,
   0.35,
   0.25
  ],
  "rise_time": 0.25,
  "duck_time": 0.25,
  "linger": 0.35,
  "near_weight": 0.25,
  "shake": 0.09,
  "shake_rate": 26.0,
  "lid_open": 1.9,
  "decoy_from": 2,
  "decoy": {
   "count": 3,
   "spread": [
    1.5,
    4.5
   ],
   "launch_gap": 0.15,
   "lead_max": 6.0,
   "flight_time": 1.1,
   "arc_height": 6.0,
   "telegraph": 0.85,
   "shell": "coal_shell",
   "ring_color": "(1.0, 0.25, 0.1, 1.0)",
   "blast_radius": 1.7,
   "blast_damage": 6.0,
   "blast_push": 4.0,
   "blast_fx_scale": 0.5,
   "shockwave": {
    "start_radius": 0.6,
    "speed": 7.0,
    "max_radius": 7.0,
    "width": 0.9,
    "thickness": 6.0,
    "lift": 0.12,
    "hit_height": 1.3,
    "damage": 4.0,
    "push": 4.0
   }
  },
  "hohoho": {
   "shouts": 3,
   "warning": 1.15,
   "gap": 0.35,
   "width": 5.0,
   "max_length": 44.0,
   "damage": 8.0,
   "push": 16.0,
   "hit_height": 3.0,
   "line_lift": 0.08
  },
  "presents": {
   "wind_time": 0.35,
   "count": [
    7,
    9,
    11
   ],
   "spread": [
    2.5,
    7.0
   ],
   "launch_gap": 0.12,
   "lead_max": 6.0,
   "flight_time": 1.3,
   "arc_height": 7.0,
   "telegraph": 0.9,
   "shell": "santa_present",
   "ring_color": "(1.0, 0.25, 0.1, 1.0)",
   "blast_radius": 1.8,
   "blast_damage": 7.0,
   "blast_push": 4.0,
   "blast_fx_scale": 0.55,
   "shockwave": {
    "start_radius": 0.6,
    "speed": 7.0,
    "max_radius": 8.0,
    "width": 0.9,
    "thickness": 6.0,
    "lift": 0.12,
    "hit_height": 1.3,
    "damage": 5.0,
    "push": 4.0
   }
  },
  "list": {
   "time": 7.0,
   "show": 1.6,
   "still_speed": 0.8,
   "still_grace": 0.8,
   "quiet_grace": 1.3,
   "repeat": 1.1,
   "rules": {
    "still": {
     "title": "HE SEES YOU WHEN YOU'RE SLEEPING!",
     "hint": "Santa's list: keep moving"
    },
    "quiet": {
     "title": "BETTER NOT POUT!",
     "hint": "Santa's list: keep throwing"
    }
   },
   "coal": {
    "flight_time": 1.0,
    "arc_height": 9.0,
    "telegraph": 0.8,
    "lead_max": 0.0,
    "shell": "coal_shell",
    "ring_color": "(1.0, 0.25, 0.1, 1.0)",
    "blast_radius": 1.6,
    "blast_damage": 7.0,
    "blast_push": 4.0,
    "blast_fx_scale": 0.5
   }
  },
  "refund": {
   "time": 8.0,
   "win_back": 0.01,
   "coal_count": 3,
   "volley_at": 0.4,
   "done_at": 1.6,
   "text": "REFUNDED!",
   "back_text": "RETURNED!"
  },
  "death_time": 2.5,
  "confetti": [
   "(0.95, 0.2, 0.25, 1.0)",
   "(1.0, 0.8, 0.25, 1.0)",
   "(0.3, 0.85, 0.4, 1.0)",
   "(0.35, 0.55, 1.0, 1.0)"
  ],
  "corridor": {
   "start_z": -29.1,
   "width": 12.0,
   "height": 8.0,
   "wall": 0.6,
   "chunk": 48.0,
   "chunks": 4,
   "reach": 400.0,
   "refit": 60.0,
   "opening": "(5.4, 4.6)",
   "door_time": 2.2,
   "booth_blast": 3,
   "pillar_every": 12.0,
   "lights": 3,
   "light_gap": 14.0,
   "light_height": 6.5,
   "light_range": 18.0,
   "light_energy": 1.6,
   "light_color": "(1.0, 0.82, 0.62, 1.0)"
  },
  "chase": {
   "pace": 3.4,
   "min_lead": 14.0,
   "max_lead": 26.0,
   "fly_height": 4.2,
   "speed": 15.0,
   "start_in": 4.0,
   "hit_radius": 1.1,
   "sections": [
    0.0,
    0.35,
    0.7
   ],
   "every": [
    2.6,
    2.1,
    1.7
   ],
   "warning": [
    1.25,
    1.15,
    1.05
   ],
   "gap": [
    3.4,
    3.0,
    2.6
   ],
   "doubles": [
    0.0,
    0.5,
    1.0
   ],
   "double_warning": 1.0,
   "behind": 30.0,
   "ahead": 80.0,
   "sweep_time": 0.3,
   "reach": 0.75,
   "edge": 0.4,
   "damage": 9.0,
   "push": 6.0,
   "hit_height": 2.8,
   "line_lift": 0.06,
   "crash_time": 1.4,
   "hint": {
    "text": "Shoot down his sleigh!",
    "seconds": 5.0
   },
   "dip": {
    "sign": 0.8,
    "down": 0.8,
    "time": 2.5,
    "up": 0.8,
    "height": 1.5,
    "lead": 8.5,
    "speed": 45.0,
    "sway": 1.0,
    "throws": [
     0.3,
     1.1
    ],
    "aside": 3.0,
    "hull_grow": 0.15,
    "blast_share": 0.95,
    "text": "SWOOPING IN!",
    "color": "(1.0, 0.8, 0.25, 1.0)",
    "ring": 1.6,
    "flash": 7.0,
    "flash_rate": 3.0,
    "present": {
     "lead_max": 6.0,
     "flight_time": 1.1,
     "arc_height": 1.6,
     "telegraph": 0.95,
     "shell": "santa_present",
     "ring_color": "(1.0, 0.25, 0.1, 1.0)",
     "blast_radius": 1.8,
     "blast_damage": 7.0,
     "blast_push": 4.0,
     "blast_fx_scale": 0.55,
     "shockwave": {
      "start_radius": 0.6,
      "speed": 7.0,
      "max_radius": 8.0,
      "width": 0.9,
      "thickness": 6.0,
      "lift": 0.12,
      "hit_height": 1.3,
      "damage": 5.0,
      "push": 4.0
     }
    }
   }
  }
 },
 "KRAMPUS_BOSS": {
  "name": "KRAMPUS",
  "max_hp": 12000.0,
  "damage_growth": 1.2,
  "tough_rate": 0.0085,
  "tough_beyond": 0.11,
  "xp": 0,
  "candy_chance": 0.0,
  "candy_min": 0,
  "candy_max": 0,
  "contact_damage": 0.0,
  "attack_range": 0.0,
  "attack_cooldown": 1.0,
  "speed": 4.0,
  "scale": 1.5,
  "head": 2.08,
  "head_radius": 0.5,
  "stages": [
   0.667,
   0.333
  ],
  "turn_rate": 7.0,
  "run": [
   5.0,
   5.8,
   6.6
  ],
  "spot": "(0.0, 0.0, -12.0)",
  "rise_time": 1.0,
  "intro_roar": 1.0,
  "step_shake": 0.12,
  "step_every": 0.38,
  "shake_near": 10.0,
  "horn_fire": 14,
  "chase": [
   2.6,
   2.2,
   1.8
  ],
  "lead": 0.8,
  "lead_max": 3.0,
  "far_distance": 10.0,
  "far": {
   "ram": 1.0,
   "leap": 1.2,
   "coals": 0.9,
   "vanish": 1.4
  },
  "slash": {
   "range": 2.8,
   "chase_gap": 1.5,
   "aim_time": 0.22,
   "warning": [
    0.55,
    0.5,
    0.45
   ],
   "reach": 3.4,
   "width": 3.0,
   "damage": 10.0,
   "push": 11.0,
   "combo": [
    1,
    2,
    3
   ],
   "combo_gap": 0.15,
   "recover": [
    0.8,
    0.6,
    0.45
   ],
   "lunge": 1.2,
   "line_lift": 0.06
  },
  "ram": {
   "cooldown": 6.0,
   "aim_time": 0.35,
   "warning": [
    0.85,
    0.75,
    0.65
   ],
   "speed": [
    17.0,
    19.0,
    21.0
   ],
   "rams": [
    1,
    1,
    2
   ],
   "width": 2.4,
   "hit_radius": 1.6,
   "damage": 12.0,
   "push": 14.0,
   "max_length": 44.0,
   "min_run": 3.0,
   "max_time": 3.0,
   "stun": [
    1.4,
    1.2,
    1.0
   ],
   "line_lift": 0.08
  },
  "leap": {
   "cooldown": 5.0,
   "crouch": 0.45,
   "time": 0.9,
   "height": 6.0,
   "max_distance": 24.0,
   "radius": 3.0,
   "damage": 12.0,
   "push": 12.0,
   "patches": 3,
   "patch_ring": 2.4,
   "ring_color": "(1.0, 0.35, 0.05, 1.0)",
   "shockwave": {
    "start_radius": 1.0,
    "speed": 8.0,
    "max_radius": 11.0,
    "width": 0.9,
    "thickness": 6.0,
    "lift": 0.12,
    "hit_height": 1.3,
    "damage": 8.0,
    "push": 6.0
   }
  },
  "coals": {
   "cooldown": 5.0,
   "mid_distance": 6.0,
   "count": [
    5,
    7,
    9
   ],
   "wind_time": 0.45,
   "launch_gap": 0.14,
   "spread": [
    2.0,
    6.5
   ],
   "flight_time": 1.2,
   "arc_height": 7.0,
   "telegraph": 0.9,
   "lead_max": 6.0,
   "shell": "fruitcake",
   "ring_color": "(1.0, 0.45, 0.05, 1.0)",
   "recover": 0.35
  },
  "vanish": {
   "cooldown": 7.0,
   "out_time": 0.3,
   "gone": [
    0.75,
    0.6,
    0.5
   ],
   "ahead": 2.6,
   "rise_time": 0.22,
   "warning": [
    0.8,
    0.7,
    0.62
   ],
   "margin": 1.5,
   "turns": [
    0.0,
    55.0,
    -55.0,
    110.0,
    -110.0,
    180.0
   ]
  },
  "trail_from": 1,
  "trail_every": 0.45,
  "trail_back": 1.8,
  "swing_from": 2,
  "summon_delay": 1.6,
  "return_delay": 1.2,
  "returns": [
   "(0.0, 0.0, -18.0)",
   "(0.0, 0.0, 14.0)",
   "(-20.0, 0.0, 0.0)",
   "(20.0, 0.0, 0.0)"
  ],
  "summon_text": "Krampus lets his beasts loose!",
  "return_text": "Krampus is back, and angrier!",
  "death_time": 3.0,
  "basement": {
   "height": 16.0,
   "spawn": "(0.0, 0.0, 16.0)",
   "rune_glow": [
    0.4,
    0.0
   ],
   "rune_dim": "(0.1, 0.2, 1.6, 1.0)",
   "rune_fade": 1.2,
   "fire_glow": [
    0.32,
    0.9
   ],
   "flare_time": 3.0,
   "markers": [
    "(-24.0, 0.0, -24.0)",
    "(0.0, 0.0, -26.0)",
    "(24.0, 0.0, -24.0)",
    "(-26.0, 0.0, 0.0)",
    "(26.0, 0.0, 0.0)",
    "(-24.0, 0.0, 20.0)",
    "(24.0, 0.0, 20.0)",
    "(0.0, 0.0, 21.0)"
   ],
   "fires": [
    "(-26.0, 0.0, -26.0)",
    "(26.0, 0.0, -26.0)",
    "(-26.0, 0.0, 21.0)",
    "(26.0, 0.0, 21.0)"
   ]
  }
 }
};
const GAME_VERSION = "1.17";

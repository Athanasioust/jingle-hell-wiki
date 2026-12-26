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
   "charges": 2,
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
  }
 },
 "PLAYER_STATS": {
  "max_hp": 100.0,
  "hp_regen": 0.0,
  "armor": 0.0,
  "move_speed_mult": 1.0,
  "damage_mult": 1.0,
  "fire_rate_mult": 1.0,
  "projectile_speed_mult": 1.0,
  "pierce": 0.0,
  "knockback_mult": 1.0,
  "crit_chance": 0.0,
  "snowball_effect": 0.0,
  "candy_mult": 1.0,
  "pickup_radius": 3.0,
  "giant_throw": 0.0,
  "headhunter": 0.0,
  "ice_breaker": 0.0,
  "inferno": 0.0,
  "perpetual_motion": 0.0,
  "last_stand": 0.0,
  "double_barrel": 0.0,
  "rudolphs_nose": 0.0,
  "headshot_mult": 0.0,
  "splitter": 0.0,
  "frozen_demise": 0.0,
  "death_wish": 0.0,
  "snowball_streak": 0.0,
  "ice_skates": 0.0,
  "frost_nova": 0.0,
  "desperate_measures": 0.0,
  "santas_favourite": 0.0,
  "kindling": 0.0,
  "fireproof": 0.0,
  "short_fuse": 0.0,
  "run_and_gun": 0.0,
  "quick_hands": 0.0,
  "boss_damage": 0.0,
  "still_regen": 0.0,
  "gluttony": 0.0,
  "lust": 0.0,
  "pride": 0.0,
  "lucky_charm": 0.0,
  "heavy_snow": 0.0,
  "nutcracker": 0.0,
  "spring_boots": 0.0,
  "harvester": 0.0,
  "envy": 0.0,
  "devil_deal": 0.0,
  "translucent_pearl": 0.0
 },
 "COMBAT": {
  "max_fire_rate": 3.0,
  "max_power": 2.5,
  "max_power_both": 1.55,
  "fuel_power": 2.0,
  "crit_multiplier": 2.0,
  "armor_per_stack": 0.92,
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
   "fire_rate": 3.0,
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
   "damage": 4.3,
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
   "damage": 80.0,
   "fire_rate": 0.6,
   "projectile_speed": 16.0,
   "projectile_size": 0.3,
   "gravity": 1.0,
   "knockback": 12.0,
   "projectiles": 1,
   "spread_deg": 0.0,
   "splash_radius": 4.0,
   "self_damage_mult": 0.01,
   "disabled": [
    "pierce",
    "headhunter"
   ]
  },
  "ray_gun": {
   "name": "Frost Ray",
   "scene": "res://game/weapons/ray_gun.tscn",
   "damage": 40.0,
   "body_mult": 0.75,
   "charge_time": 0.8,
   "auto_fire_when_full": false,
   "range": 40.0,
   "max_hits": 30,
   "knockback": 2.0,
   "fizzle_min_charge": 0.1,
   "beam_fade": 0.15,
   "beam_width": 1.6,
   "glow_min": 0.5,
   "glow_max": 8.0,
   "fire_shake": 0.12,
   "pierce_all": true,
   "chain_range": 7.0,
   "chain_max": 12,
   "chain_width": 0.7,
   "disabled": [
    "projectile_speed_mult",
    "pierce",
    "snowball_effect",
    "splitter"
   ]
  },
  "coal_bomb": {
   "name": "Coal Bomb",
   "scene": "res://game/weapons/coal_bomb.tscn",
   "projectile": "coal_bomb",
   "damage": 38.0,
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
   "self_damage_mult": 0.015,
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
   "value": 0.5,
   "mode": "add",
   "desc": "Heal a little every second"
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
   "value": 0.12,
   "mode": "add",
   "desc": "Run faster"
  },
  "sweet_tooth": {
   "name": "Sweet Tooth",
   "group": "economy",
   "stat": "candy_mult",
   "value": 0.25,
   "mode": "add",
   "also": {
    "pickup_radius": 1.0
   },
   "label": "Candy",
   "desc": "Elves drop more candy, and it flies to you from further away"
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
  "power_throw": {
   "name": "Power Throw",
   "group": "snowball",
   "tag": "speed",
   "stat": "projectile_speed_mult",
   "value": 0.25,
   "mode": "add",
   "also": {
    "knockback_mult": 0.3
   },
   "label": "Projectile speed",
   "desc": "Your shots fly faster and push elves back further"
  },
  "pierce": {
   "name": "Pierce",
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
   "group": "snowball",
   "tag": "blast",
   "stat": "snowball_effect",
   "value": 1.0,
   "mode": "add",
   "desc": "Bigger snowballs. Snow Cannon and Coal Bomb blasts reach 10% further"
  },
  "wrath": {
   "name": "Wrath",
   "group": "snowball",
   "stat": "boss_damage",
   "value": 0.25,
   "mode": "add",
   "desc": "More damage to elites and bosses"
  },
  "sloth": {
   "name": "Sloth",
   "group": "survival",
   "stat": "still_regen",
   "value": 1.5,
   "mode": "add",
   "desc": "Heal while you stand still in a wave"
  },
  "gluttony": {
   "name": "Gluttony",
   "group": "survival",
   "stat": "gluttony",
   "value": 10.0,
   "mode": "add",
   "desc": "Every consumable you buy in Santa's shop raises your max HP"
  },
  "lust": {
   "name": "Lust",
   "group": "economy",
   "tag": "risk",
   "stat": "lust",
   "value": 1.0,
   "mode": "add",
   "text": "Your next level-up is a gamble: 50% only rare cards and legendaries, 50% nothing at all",
   "rare_text": "Your next level-up is a gamble: 65% only rare cards and legendaries, 35% nothing at all"
  },
  "pride": {
   "name": "Pride",
   "group": "snowball",
   "stat": "pride",
   "value": 1.0,
   "mode": "add",
   "needs": "stat_card",
   "text": "One more of the stat card you've taken the most",
   "rare_text": "Two more of the stat card you've taken the most"
  },
  "splitter": {
   "name": "Snowball Splitter",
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
   "text": "Elves you kill shatter into ice, hurting elves nearby"
  },
  "death_wish": {
   "name": "Death Wish",
   "group": "passive",
   "stat": "death_wish",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Every 10th kill: your next 3 shots deal x2 damage (Frost Ray: the next beam)"
  },
  "snowball_streak": {
   "name": "Naughty List",
   "group": "passive",
   "tag": "risk",
   "stat": "snowball_streak",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Every kill without getting hit: +5% damage (up to +50%)"
  },
  "ice_skates": {
   "name": "Ice Skates",
   "group": "passive",
   "stat": "ice_skates",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Keep moving to build up to +35% speed"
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
   "text": "Below 30% HP: +60% fire rate"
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
   "group": "passive",
   "tag": "fire",
   "stat": "kindling",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Critical hits set elves on fire for 3 s"
  },
  "fireproof": {
   "name": "Fireproof",
   "group": "passive",
   "tag": "fire",
   "stat": "fireproof",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Fire can't hurt you. Standing in any fire, yours or theirs: +30% damage"
  },
  "short_fuse": {
   "name": "Short Fuse",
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
  "run_and_gun": {
   "name": "Run and Gun",
   "group": "passive",
   "tag": "speed",
   "stat": "run_and_gun",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "+25% fire rate while you move (Frost Ray: charges faster)"
  },
  "coal_heart": {
   "name": "Coal Heart",
   "group": "passive",
   "tag": "risk",
   "stat": "damage_mult",
   "value": 0.4,
   "mode": "percent",
   "also_percent": {
    "max_hp": -0.3
   },
   "unique": true,
   "weight": 0.5,
   "text": "+40% damage, but -30% max HP"
  },
  "quick_hands": {
   "name": "Quick Hands",
   "group": "passive",
   "tag": "speed",
   "stat": "quick_hands",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Switching weapon gives +50% damage for 2 s (every 4 s)"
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
  "heavy_snow": {
   "name": "Heavy Snow",
   "group": "passive",
   "tag": "freeze",
   "stat": "heavy_snow",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Hits have a 20% chance to slow an elf to half speed for 2 s"
  },
  "nutcracker": {
   "name": "Nutcracker",
   "group": "passive",
   "tag": "risk",
   "stat": "nutcracker",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Getting hit: 5% chance to explode. You lose 25% of your HP, elves within 5 m take 120 damage"
  },
  "spring_boots": {
   "name": "Spring Boots",
   "group": "passive",
   "stat": "spring_boots",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Jump 20% higher"
  },
  "harvester": {
   "name": "Harvester",
   "group": "passive",
   "tag": "precision",
   "stat": "harvester",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "Critical hits heal you 2 HP (at most 4 HP a second)"
  },
  "envy": {
   "name": "Envy",
   "group": "passive",
   "tag": "speed",
   "stat": "envy",
   "value": 1.0,
   "mode": "add",
   "unique": true,
   "weight": 0.5,
   "text": "While you have armor or a shield: +20% damage and fire rate"
  }
 },
 "PASSIVES": {
  "splitter_interval": 0.6,
  "splitter_count": 3,
  "splitter_damage": 0.4,
  "splitter_size": 0.6,
  "splitter_speed": 12.0,
  "demise_radius": 2.5,
  "demise_damage": 12.0,
  "death_wish_every": 10,
  "death_wish_shots": 3,
  "death_wish_damage": 2.0,
  "headhunter_radius": 3.0,
  "headhunter_damage": 0.5,
  "streak_per_kill": 0.05,
  "streak_max": 0.5,
  "streak_timeout": 4.0,
  "skates_max": 0.35,
  "skates_build_time": 3.0,
  "skates_min_speed": 1.0,
  "skates_step": 0.05,
  "nova_radius": 5.0,
  "nova_freeze": 1.5,
  "nova_cooldown": 5.0,
  "desperate_hp": 0.3,
  "desperate_fire_rate": 0.6,
  "favourite_gift_mult": 3.0,
  "kindling_dps": 5.0,
  "kindling_time": 3.0,
  "fireproof_damage": 0.3,
  "fireproof_check": 0.1,
  "short_fuse_radius": 1.5,
  "short_fuse_mult": 1.5,
  "run_fire_rate": 0.25,
  "run_min_speed": 1.0,
  "quick_hands_damage": 0.5,
  "quick_hands_time": 2.0,
  "quick_hands_cooldown": 4.0,
  "wrath_elites": true,
  "sloth_still_speed": 0.3,
  "sloth_delay": 0.5,
  "lust_chance": {
   "common": 0.5,
   "rare": 0.65
  },
  "lust_legendary": 0.2,
  "lucky_charm_chance": 0.15,
  "lucky_charm_protect": 0.3,
  "heavy_snow_chance": 0.2,
  "heavy_snow_mult": 0.5,
  "heavy_snow_time": 2.0,
  "nutcracker_chance": 0.05,
  "nutcracker_self": 0.25,
  "nutcracker_radius": 5.0,
  "nutcracker_damage": 120.0,
  "spring_jump": 1.2,
  "harvester_heal": 2.0,
  "harvester_cooldown": 0.5,
  "envy_damage": 0.2,
  "envy_fire_rate": 0.2
 },
 "WEAPON_UPGRADES": {
  "heavy_present": {
   "name": "Heavy Present",
   "requires": "gift_box",
   "path": "a",
   "tier": 1,
   "tag": "precision",
   "text": "Big snowballs: x4 damage, x2 knockback.",
   "tint": "(1.0, 0.72, 0.32, 1.0)",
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
   "tint": "(1.0, 0.3, 0.2, 1.0)",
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
   "tint": "(0.55, 1.0, 0.6, 1.0)",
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
   "tint": "(0.2, 0.95, 0.45, 1.0)",
   "projectiles": 2.0,
   "bounces": 1.0
  },
  "sugar_overload": {
   "name": "Sugar Overload",
   "requires": "gatling",
   "path": "a",
   "tier": 1,
   "tag": "speed",
   "text": "x2.2 damage. Every hit speeds the gatling up, to x1.75 fire rate.",
   "tint": "(1.0, 0.55, 0.75, 1.0)",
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
   "tint": "(1.0, 0.2, 0.55, 1.0)",
   "full_ramp_pierce": 2.0,
   "damage_mult": 1.8
  },
  "peppermint_frost": {
   "name": "Peppermint Frost",
   "requires": "gatling",
   "path": "b",
   "tier": 1,
   "tag": "freeze",
   "text": "x3.6 damage. 5 hits freeze an elf for 1 s. Frozen elves take +75% from the gatling.",
   "tint": "(0.5, 0.95, 0.95, 1.0)",
   "frost_hits": 5.0,
   "frost_hit_freeze": 1.0,
   "frozen_bonus": 0.75,
   "damage_mult": 3.6
  },
  "brittle": {
   "name": "Brittle",
   "requires": "gatling",
   "path": "b",
   "tier": 2,
   "tag": "blast",
   "text": "+35% damage, 50% faster. Elves that die frozen shatter, hurting elves within 3 m.",
   "tint": "(0.2, 0.7, 1.0, 1.0)",
   "shatter_damage": 1.0,
   "shatter_radius": 3.0,
   "damage_mult": 1.35,
   "fire_rate_mult": 1.5
  },
  "snowball_earth": {
   "name": "Snowball Earth",
   "requires": "bazooka",
   "path": "a",
   "tier": 1,
   "tag": "blast",
   "text": "Blast radius x1.6, +70% damage, 20% faster.",
   "tint": "(1.0, 0.95, 0.85, 1.0)",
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
   "tint": "(1.0, 1.0, 1.0, 1.0)",
   "rolls": 2.0,
   "roll_damage": 1.0,
   "size_mult": 1.3
  },
  "deep_freeze": {
   "name": "Deep Freeze",
   "requires": "bazooka",
   "path": "b",
   "tier": 1,
   "tag": "freeze",
   "text": "x2 damage, 35% faster. Blasts are bigger, freeze elves for 1.5 s and leave a patch that slows them.",
   "tint": "(0.45, 0.85, 1.0, 1.0)",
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
   "text": "+20% damage. Frost patches last twice as long and hurt elves.",
   "tint": "(0.15, 0.55, 1.0, 1.0)",
   "patch_time_add": 1.0,
   "patch_dps": 30.0,
   "damage_mult": 1.2
  },
  "chain_lightning": {
   "name": "Chain Lightning",
   "requires": "ray_gun",
   "path": "a",
   "tier": 1,
   "tag": "speed",
   "text": "+50% damage, charges 10% faster. The beam jumps from each elf hit to 3 more nearby (60% damage).",
   "tint": "(1.0, 0.95, 0.35, 1.0)",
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
   "tint": "(0.75, 0.9, 1.0, 1.0)",
   "freeze_time": 1.0,
   "damage_mult": 1.4,
   "charge_time_mult": 0.7
  },
  "overcharge": {
   "name": "Overcharge",
   "requires": "ray_gun",
   "path": "b",
   "tier": 1,
   "tag": "precision",
   "text": "x2.6 damage. The beam is so wide it hits every elf it touches.",
   "tint": "(0.8, 0.5, 1.0, 1.0)",
   "damage_mult": 2.6,
   "beam_width_mult": 3.0,
   "beam_reach": 1.2
  },
  "absolute_zero": {
   "name": "Absolute Zero",
   "requires": "ray_gun",
   "path": "b",
   "tier": 2,
   "tag": "blast",
   "text": "Charges 28% faster. Elves killed by the beam explode for its full damage within 4 m.",
   "tint": "(0.55, 0.2, 1.0, 1.0)",
   "kill_burst_damage": 1.0,
   "kill_burst_radius": 4.0,
   "charge_time_mult": 0.72
  },
  "cluster_coal": {
   "name": "Cluster Coal",
   "requires": "coal_bomb",
   "path": "a",
   "tier": 1,
   "tag": "blast",
   "text": "Splits into 3 bombs, thrown 25% faster.",
   "tint": "(0.95, 0.75, 0.45, 1.0)",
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
   "tint": "(1.0, 0.5, 0.2, 1.0)",
   "projectiles": 2.0,
   "damage_mult": 1.15,
   "fire_rate_mult": 1.2
  },
  "hot_coals": {
   "name": "Hot Coals",
   "requires": "coal_bomb",
   "path": "b",
   "tier": 1,
   "tag": "fire",
   "text": "+90% damage, 35% faster. Leaves burning ground for 4 s that hurts elves, never you.",
   "tint": "(0.6, 1.0, 0.4, 1.0)",
   "damage_mult": 1.9,
   "ember_dps": 20.0,
   "fire_rate_mult": 1.35
  },
  "wildfire": {
   "name": "Wildfire",
   "requires": "coal_bomb",
   "path": "b",
   "tier": 2,
   "tag": "fire",
   "text": "+45% damage, 35% faster. Burning elves that die set up to 3 elves near them on fire.",
   "tint": "(0.25, 1.0, 0.2, 1.0)",
   "ember_spread": 3.0,
   "ember_dps": 20.0,
   "damage_mult": 1.45,
   "fire_rate_mult": 1.35
  }
 },
 "OFFER": {
  "tier1_weight": 0.8,
  "tier2_weight": 1.2,
  "tag_mult": 1.5,
  "gift_path_level": 3
 },
 "CARD_RARITY": {
  "rare_chance": 0.125,
  "rare_value_mult": 2.0,
  "legendary_chance": 0.0333333333333333
 },
 "LEGENDARY_CARDS": {
  "avalanche": {
   "name": "Avalanche",
   "text": "A giant snowball every 4 s of shooting (Frost Ray: a beam with x3 damage)",
   "stat": "giant_throw",
   "value": 1.0,
   "mode": "add"
  },
  "headhunter": {
   "name": "Headhunter",
   "tag": "precision",
   "text": "Headshot kills explode into ice shards",
   "stat": "headhunter",
   "value": 1.0,
   "mode": "add"
  },
  "ice_breaker": {
   "name": "Ice Breaker",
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
   "needs": "fire",
   "text": "Your fire burns 2x as hard and lasts 2x as long",
   "stat": "inferno",
   "value": 1.0,
   "mode": "add"
  },
  "perpetual_motion": {
   "name": "Perpetual Motion",
   "tag": "speed",
   "text": "Each kill gives +2% fire rate, up to +60%. Getting hit resets it",
   "stat": "perpetual_motion",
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
   "text": "The next path you take ignores the lock: both paths of one weapon work together",
   "stat": "double_barrel",
   "value": 1.0,
   "mode": "add"
  },
  "rudolphs_nose": {
   "name": "Rudolph's Nose",
   "tag": "precision",
   "boss_only": true,
   "text": "A red laser hits the nearest elf in sight every 3 s",
   "stat": "rudolphs_nose",
   "value": 1.0,
   "mode": "add"
  },
  "devil_deal": {
   "name": "Devil Deal",
   "tag": "risk",
   "text": "Your max HP becomes 1: all of it turns into a devil's shield (x1.5) that refills after 3 s without a hit. Max HP you gain later grows the shield",
   "stat": "devil_deal",
   "value": 1.0,
   "mode": "add"
  },
  "translucent_pearl": {
   "name": "Translucent Pearl",
   "text": "Every stat card counts once more, at rare value: damage, fire rate, max HP, armor, speed, pierce, crits and more",
   "stat": "translucent_pearl",
   "value": 1.0,
   "mode": "add"
  }
 },
 "LEGENDARIES": {
  "ice_breaker_mult": 2.0,
  "ice_breaker_boss_mult": 1.25,
  "inferno_damage": 2.0,
  "inferno_time": 2.0,
  "perpetual_per_kill": 0.02,
  "perpetual_max": 0.6,
  "last_stand_time": 3.0,
  "nose_interval": 3.0,
  "nose_damage": 45.0,
  "nose_range": 30.0,
  "nose_retry": 0.25,
  "nose_width": 1.6,
  "nose_time": 0.25,
  "nose_color": "(1.0, 0.12, 0.08, 1.0)",
  "devil_conversion": 1.5,
  "devil_delay": 3.0,
  "devil_rate": 0.25
 },
 "SHOP": {
  "price_growth": 1.45,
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
   "gatling": {
    "name": "Candy Cane Gatling",
    "desc": "Hold to spray small, fast snowballs. Each hit is light: go for heads.",
    "type": "weapon",
    "price": 55,
    "weapon": "gatling"
   },
   "milk_and_cookies": {
    "name": "Milk & cookies",
    "desc": "An extra life: revive at 50% HP. Hold 1 at a time.",
    "type": "consumable",
    "price": 200,
    "revive_fraction": 0.5,
    "max_held": 1
   },
   "bazooka": {
    "name": "Snow Cannon",
    "desc": "A big snowball that explodes on impact: blast damage and big knockback. The blast can sting you too.",
    "type": "weapon",
    "price": 75,
    "weapon": "bazooka"
   },
   "ray_gun": {
    "name": "Frost Ray",
    "desc": "Hold to charge, release: a beam through EVERY enemy in line.",
    "type": "weapon",
    "price": 65,
    "weapon": "ray_gun"
   },
   "rocket_skates": {
    "name": "Rocket Skates",
    "desc": "A dash: 5 metres in a flash, on the ground or in the air, straight through elves. 2 charges, 6 s each to come back. Only its start is safe from hits.",
    "type": "movement",
    "price": 45,
    "ability": "dash"
   },
   "slide_boots": {
    "name": "Slide Boots",
    "desc": "A snow slide: a burst of speed while you run. Jump out of it and it launches you. Land, jump once more, land and slide again to go even faster.",
    "type": "movement",
    "price": 35,
    "ability": "slide"
   },
   "coal_bomb": {
    "name": "Coal Bomb",
    "desc": "Lob a coal-packed snowball: it blows up on an elf, or after 1.2 s on the ground. The blast can sting you too.",
    "type": "weapon",
    "price": 50,
    "weapon": "coal_bomb"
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
  "quota_growth": 0.06,
  "hp_growth": 0.2,
  "damage_start": 1.2,
  "damage_growth": 0.11,
  "mix_growth": 0.14,
  "speed_growth": 0.02,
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
  "entry_after": 0.5,
  "wave_quota_mult": 0.6,
  "trickle_max_alive": 6,
  "trickle_interval": 2.0,
  "max_hp": 5400.0,
  "hp_growth": 0.45,
  "damage_growth": 0.9,
  "speed": 2.5,
  "contact_damage": 5.0,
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
   0.75,
   1.3
  ],
  "phase2_gap": [
   0.55,
   0.95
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
   "damage": 11.0,
   "push": 12.0,
   "hit_radius": 1.9,
   "stun": 1.2,
   "line_width": 2.6,
   "max_length": 60.0,
   "min_run": 1.0,
   "wall_dot": 0.5,
   "trail_spacing": 3.0,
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
   "damage": 8.0,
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
   "blast_damage": 6.0,
   "blast_push": 4.0,
   "blast_fx_scale": 0.5
  },
  "laser": {
   "charge_time": 1.0,
   "sweep_time": 2.0,
   "sweep": 90.0,
   "wide_sweep": 180.0,
   "tick": 0.2,
   "tick_damage": 4.0,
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
  "death_time": 1.8,
  "reward": {
   "candy_pieces": 12,
   "candy_each": 5,
   "xp_orbs": 12,
   "xp_each": 8,
   "spread": 3.0,
   "attract_delay": 0.8
  }
 },
 "XP_CURVE": {
  "base": 8.0,
  "growth": 1.18
 },
 "HEADSHOT": {
  "mult": 2.0,
  "kind_mult": {
   "crawler_elf": 1.5,
   "rudolph": 2.0,
   "frosty": 1.5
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
  "xp_bonus": 0.1,
  "xp_bonus_max": 0.5,
  "anger": 0.03,
  "anger_max": 0.45,
  "rewards": {
   "card": "Free card",
   "rare_card": "Rare card",
   "candy_gift": "Candy + gift",
   "xp": "+%d%% XP"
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
    "reward": "candy_gift",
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
    "reward": "xp",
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
  "max_hp": 5400.0,
  "hp_growth": 0.45,
  "damage_growth": 0.9,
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
    "fire_interval": 1.6,
    "volley": 1
   },
   {
    "fire_interval": 1.1,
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
   "flight_time": 1.1,
   "arc_height": 4.5,
   "telegraph": 0.75,
   "shell": "frosty_snowball",
   "ring_color": "(0.45, 0.8, 1.0, 1.0)",
   "blast_radius": 1.7,
   "blast_damage": 9.0,
   "blast_push": 4.0,
   "blast_fx_scale": 0.5,
   "snow": true
  },
  "toss": {
   "telegraph": 1.5,
   "speed": 14.0,
   "bounces": [
    7,
    8
   ],
   "shown_bounces": 3,
   "slowdown": 0.9,
   "min_speed": 7.0,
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
  "death_time": 1.0
 },
 "KRAMPUS": {
  "chances": [
   0.2,
   0.4,
   0.6,
   0.75
  ],
  "damage_penalty": 1.0,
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
  "card_color": "(1.0, 0.18, 0.15, 1.0)"
 },
 "BOSS_POOL": {
  "rudolph": 1.0,
  "frosty": 1.0
 }
};
const GAME_VERSION = "1.9";

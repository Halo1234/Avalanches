

*label|
@history enabled=false

;@roguelike_option debug
;@roguelike_option debug_dump_map
@roguelike_option debug_show_enemies
;@roguelike_option debug_move_enemies
;@roguelike_option debug_mini_map_full_open
;@roguelike_option debug_attack
;@roguelike_option debug_check_pos
@roguelike_option debug_measure_time
;@roguelike_option debug_not_tracking_mode
;@roguelike_option debug_skip
;@roguelike_option debug_show_trap
;@roguelike_option debug_trap
@roguelike_option debug_show_transparent_character
;@roguelike_option debug_show_item_name
;@roguelike_option debug_message_to_console

; Sound effect settings
@roguelike_sound sort=maou_se_sound22 enter=maou_se_sound19 button=maou_se_sound_pc01 ng=maou_se_onepoint33

@roguelike_save_load left=0 top=0 width=800 height=600 margin_left=20 margin_top=80
@roguelike_save_load record_storage=RoguelikeSaveLoadRecord blank_thumbnail_storage=RoguelikeBlankThumbnail
@roguelike_save_load font_height=24 caption_color=0xFFFFFF
@roguelike_save_load thumbnail_left=80 thumbnail_top=10
@roguelike_save_load index_left=250 index_top=20 index_opacity=0
@roguelike_save_load subject_left=280 subject_top=20 subject_opacity=0
@roguelike_save_load date_left=250 date_top=40 date_opacity=0
@roguelike_save_load floor_left=280 floor_top=80 floor_opacity=0
@roguelike_save_load death_left=380 death_top=80 death_opacity=0
@roguelike_save_load delete_button_left=630 delete_button_top=30 delete_button_width=60 delete_button_height=40 delete_button_caption=Delete
@roguelike_save_load data_max=10
@roguelike_save_load show
@s

@roguelike_save_load hide

; Load map chips
@roguelike_load_chips storage=roguelike_mapchips.dic
@roguelike_load_chips name=StairsDown group_id=100000000 stairs_down
@roguelike_load_chips name=StairsUp group_id=100000001 stairs_up

; Basic settings
@roguelike_option grid_width=64 grid_height=64
@roguelike_option map_width=50 map_height=50
@roguelike_option max_floor=10
@roguelike_option room_count_min=4 room_count_max=8
@roguelike_option item_count_min=4 item_count_max=8
@roguelike_option money_count_min=1 money_count_max=3
@roguelike_option enemy_count_min=4 enemy_count_max=8
@roguelike_option trap_lower_floor=1 trap_upper_floor=99 trap_min=1 trap_max=3
@roguelike_option message_layer_name=message1 font_size=16
@roguelike_option enemy_sleeping=20
@roguelike_option enemy_wakeup=20
@roguelike_option monster_house_rate=10
@roguelike_option go_back_target=*go_back
@roguelike_option gameover_target=*gameover
@roguelike_option return_trip
@roguelike_option shop_rate=10
@roguelike_option not_trap_triggered=20
@roguelike_option key_item_name=宝箱
@roguelike_option warning_turn=1000

; Load rooms
@roguelike_load_room name=0 storage=initial_room001.ary initial_room
@roguelike_load_room name=1 storage=initial_room002.ary initial_room
@roguelike_load_room name=2 storage=room999.ary boss_room
@roguelike_load_room name=3 storage=room_shop1.ary shop_room
@roguelike_load_room name=4 storage=room_shop2.ary shop_room
@roguelike_load_room name=5 storage=room001.ary
@roguelike_load_room name=6 storage=room002.ary lower=2 upper=10
@roguelike_load_room name=7 storage=room003.ary
@roguelike_load_room name=8 storage=room004.ary
@roguelike_load_room name=9 storage=room005.ary
@roguelike_load_room name=10 storage=room006.ary lower=2 upper=10
@roguelike_load_room name=11 storage=room007.ary lower=2 upper=10

; Load items
@roguelike_load_items storage=items.ary
@roguelike_load_item_type storage=itemtype.ary
@roguelike_load_unidentified storage=unidentified.ary

; Load traps
@roguelike_load_trap storage=roguelike_trap.ary

; Load characters (they are not shown because they are not deployed)
@roguelike_load_character storage=プレイヤー.dic image_storage=roguelike_main_character player
@roguelike_load_character storage=スライム.dic image_storage=roguelike_slime_character min_floor=1 max_floor=10
@roguelike_load_character storage=ドラゴン.dic image_storage=roguelike_dragon_character min_floor=1 max_floor=30
@roguelike_load_character storage=透明な敵.dic image_storage=roguelike_knight_character min_floor=1 max_floor=30
@roguelike_load_character storage=店員.dic image_storage=roguelike_npc_character clerk
@roguelike_load_character storage=ボス.dic image_storage=roguelike_boss_character boss
@roguelike_load_character storage=案内員.dic image_storage=roguelike_npc_character npc

; BGM settings
@roguelike_sound bgm_initial=maou_bgm_acoustic52 bgm_monster_house=bgm001 bgm_boss=maou_bgm_neorock83 bgm_shop=maou_bgm_piano40 bgm_steal=maou_bgm_orchestra24
@roguelike_sound bgm_room_group1=maou_bgm_acoustic54 bgm_room_group2=maou_bgm_healing17

; Sound effect settings
@roguelike_sound item_use0=maou_se_sound_drink01 item_use1=maou_se_magical07 item_use2=maou_se_sound_paper01
@roguelike_sound warning=maou_se_sound23
@roguelike_sound attack_プレイヤー=maou_se_battle01
@roguelike_sound damage=maou_se_sound01 critical_damage=maou_se_battle10 levelup=maou_se_jingle05
@roguelike_sound イオナズンの巻物=maou_se_battle_explosion06
@roguelike_sound ダメージ罠=maou_se_battle18 巻き込み型ダメージ罠=maou_se_battle18

; Main menu
@roguelike_menu storage=RoguelikeMenuBack.png left=10 top=10
@roguelike_menu item_button_caption=Item item_button_left=20 item_button_top=20 item_button_width=60 item_button_height=30 item_button_body_opacity=0 item_button_caption_color=0xFFFFFF
@roguelike_menu foot_button_caption=Foot foot_button_left=70 foot_button_top=20 foot_button_width=60 foot_button_height=30 foot_button_body_opacity=0 foot_button_caption_color=0xFFFFFF
@roguelike_menu map_button_caption=Map map_button_left=20 map_button_top=60 map_button_width=60 map_button_height=30 map_button_body_opacity=0 map_button_caption_color=0xFFFFFF
@roguelike_menu pause_button_caption=Pause pause_button_left=70 pause_button_top=60 pause_button_width=60 pause_button_height=30 pause_button_body_opacity=0 pause_button_caption_color=0xFFFFFF
@roguelike_menu giveup_button_caption=GiveUp giveup_button_left=120 giveup_button_top=20 giveup_button_width=60 giveup_button_height=30 giveup_button_body_opacity=0 giveup_button_caption_color=0xFFFFFF

; Item menu
@roguelike_item_menu storage=RoguelikeItemMenuBack.png left=300 top=80 margin_left=50 margin_top=40 margin_right=50
@roguelike_item_menu button_body_opacity=0 button_caption_color=0xFFFFFF
@roguelike_item_menu price_body_opacity=0 price_caption_color=0xFF0000
@roguelike_item_menu equip_icon_storage=RoguelikeStatusEquip.png curse_icon_storage=RoguelikeStatusCurse.png protection_icon_storage=RoguelikeStatusProtection.png

; Item submenu
@roguelike_item_sub_menu storage=RoguelikeItemSubMenuBack.png left=680 top=100 margin_left=20 margin_top=20
@roguelike_item_sub_menu used_button_caption=Use used_button_width=60 used_button_height=30 used_button_body_opacity=0 used_button_caption_color=0xFFFFFF
@roguelike_item_sub_menu equip_button_caption=Equip equip_button_width=60 equip_button_height=30 equip_button_body_opacity=0 equip_button_caption_color=0xFFFFFF
@roguelike_item_sub_menu remove_equip_button_caption=Remove remove_equip_button_width=60 remove_equip_button_height=30 remove_equip_button_body_opacity=0 remove_equip_button_caption_color=0xFFFFFF
@roguelike_item_sub_menu see_button_caption=See see_button_width=60 see_button_height=30 see_button_body_opacity=0 see_button_caption_color=0xFFFFFF
@roguelike_item_sub_menu input_button_caption=Store input_button_width=60 input_button_height=30 input_button_body_opacity=0 input_button_caption_color=0xFFFFFF
@roguelike_item_sub_menu output_button_caption=TakeOut output_button_width=60 output_button_height=30 output_button_body_opacity=0 output_button_caption_color=0xFFFFFF
@roguelike_item_sub_menu put_button_caption=Put put_button_width=60 put_button_height=30 put_button_body_opacity=0 put_button_caption_color=0xFFFFFF
@roguelike_item_sub_menu throw_button_caption=Throw throw_button_width=60 throw_button_height=30 throw_button_body_opacity=0 throw_button_caption_color=0xFFFFFF
@roguelike_item_sub_menu name_button_caption=Name name_button_width=60 name_button_height=30 name_button_body_opacity=0 name_button_caption_color=0xFFFFFF
@roguelike_item_sub_menu shooting_button_caption=Shoot shooting_button_width=60 shooting_button_height=30 shooting_button_body_opacity=0 shooting_button_caption_color=0xFFFFFF
@roguelike_item_sub_menu pickup_button_caption=PickUp pickup_button_width=60 pickup_button_height=30 pickup_button_body_opacity=0 pickup_button_caption_color=0xFFFFFF
@roguelike_item_sub_menu exchange_button_caption=Exchange exchange_button_width=60 exchange_button_height=30 exchange_button_body_opacity=0 exchange_button_caption_color=0xFFFFFF

; Edit item name
@roguelike_edit_item_name storage=RoguelikeEditItemNameBack.png left=0 top=200 margin_left=70 margin_top=30 character_left=50 character_top=20
@roguelike_edit_item_name viewer_storage=RoguelikeItemNameBack.png viewer_left=0 viewer_top=80 viewer_margin_left=70 viewer_margin_top=30 viewer_margin_right=70 viewer_margin_bottom=30 viewer_font_height=32 viewer_edit_ghost_text="Enter an alias."
@roguelike_edit_item_name history_left=0 history_top=0 history_width=800 history_height=600 history_margin_left=40 history_margin_top=40 history_margin_right=40 history_margin_bottom=40 history_item_button_width=720 history_item_button_height=40 history_font_height=32
@roguelike_edit_item_name kana_button_caption=Katakana kana_button_left=650 kana_button_top=100 kana_button_width=80 kana_button_height=30
@roguelike_edit_item_name hiragana_button_caption=Hiragana
@roguelike_edit_item_name delete_button_caption=Delete delete_button_left=650 delete_button_top=140 delete_button_width=80 delete_button_height=30
@roguelike_edit_item_name cancel_button_caption=Cancel cancel_button_left=650 cancel_button_top=180 cancel_button_width=80 cancel_button_height=30
@roguelike_edit_item_name history_button_caption=History history_button_left=650 history_button_top=220 history_button_width=80 history_button_height=30
@roguelike_edit_item_name enter_button_caption=Confirm enter_button_left=650 enter_button_top=260 enter_button_width=80 enter_button_height=30

; Status bar settings
@roguelike_status_bar left=10 top=10 width=780 height=80 body_opacity=0
@roguelike_status_bar floor_number_label_storage=RoguelikeStatusFloor.png floor_number_label_left=0 floor_number_label_top=0
@roguelike_status_bar floor_number_left=70 floor_number_top=0 floor_number_width=40 floor_number_height=20 floor_number_body_opacity=0 floor_number_caption_color=0xFFFFFF
@roguelike_status_bar level_label_storage=RoguelikeStatusLv.png level_label_left=120 level_label_top=0
@roguelike_status_bar level_left=190 level_top=0 level_width=40 level_height=20 level_body_opacity=0 level_caption_color=0xFFFFFF
@roguelike_status_bar hp_label_storage=RoguelikeStatusHP.png hp_label_left=240 hp_label_top=0
@roguelike_status_bar hp_left=310 hp_top=0 hp_width=180 hp_height=20 hp_body_opacity=0 hp_caption_color=0xFFFFFF
@roguelike_status_bar hp_bar_left=310 hp_bar_top=20 hp_bar_width=200 hp_bar_height=10
@roguelike_status_bar money_label_storage=RoguelikeStatusMoney.png money_label_left=720 money_label_top=0
@roguelike_status_bar money_left=640 money_top=0 money_width=80 money_height=20 money_body_opacity=0 money_caption_color=0xFFFFFF

; Status settings
@roguelike_status storage=RoguelikeStatusBack.png left=10 top=350
@roguelike_status weapon_power_label_caption=WeaponStrength weapon_power_label_left=60 weapon_power_label_top=40 weapon_power_label_body_opacity=0 weapon_power_label_caption_color=0xFFFFFF
@roguelike_status weapon_power_left=140 weapon_power_top=40 weapon_power_caption_color=0xFFFFFF weapon_power_body_opacity=0
@roguelike_status armor_power_label_caption=ArmorStrength armor_power_label_left=60 armor_power_label_top=60 armor_power_label_body_opacity=0 armor_power_label_caption_color=0xFFFFFF
@roguelike_status armor_power_left=140 armor_power_top=60 armor_power_caption_color=0xFFFFFF armor_power_body_opacity=0
@roguelike_status player_power_label_caption=Strength player_power_label_left=60 player_power_label_top=80 player_power_label_body_opacity=0 player_power_label_caption_color=0xFFFFFF
@roguelike_status player_power_left=140 player_power_top=80 player_power_caption_color=0xFFFFFF player_power_body_opacity=0
@roguelike_status fullness_level_label_caption=Fullness fullness_level_label_left=220 fullness_level_label_top=40 fullness_level_label_body_opacity=0 fullness_level_label_caption_color=0xFFFFFF
@roguelike_status fullness_level_left=300 fullness_level_top=40 fullness_level_caption_color=0xFFFFFF fullness_level_body_opacity=0
@roguelike_status experience_label_caption=Experience experience_label_left=220 experience_label_top=60 experience_label_body_opacity=0 experience_label_caption_color=0xFFFFFF
@roguelike_status experience_left=300 experience_top=60 experience_caption_color=0xFFFFFF experience_body_opacity=0

; Yes/No choices
@roguelike_yesno storage=RoguelikeItemSubMenuBack.png left=680 top=100
@roguelike_yesno yes_caption=Yes yes_left=20 yes_top=20 yes_width=60 yes_height=30 yes_body_opacity=0 yes_caption_color=0xFFFFFF
@roguelike_yesno no_caption=No no_left=20 no_top=50 no_width=60 no_height=30 no_body_opacity=0 no_caption_color=0xFFFFFF

; Set events for stairs
;@roguelike_stairs_event name=StairsDown target=*to_down
;@roguelike_stairs_event name=StairsUp target=*to_up

; Events triggered when returning
@roguelike_option money=500 money_target=*go_back_over500_init
@roguelike_option money=2500 money_target=*go_back_over2500_init

; Set the money icon
@roguelike_money storage=お金アイコン

; Place the player
@roguelike_character id=player name=プレイヤー x=1 y=1

; Initialize
@roguelike initialize

;@roguelike_character id=enemy1 name=透明な敵 x=6 y=3
;@roguelike_character id=enemy2 name=ドラゴン x=7 y=3
;@roguelike_character id=enemy3 name=ドラゴン x=6 y=3
;@roguelike_character id=enemy4 name=スライム x=4 y=3
;@roguelike_character id=enemy5 name=ドラゴン x=5 y=5
;@roguelike_character id=enemy6 name=ドラゴン x=3 y=5
;@roguelike_character id=enemy8 name=スライム x=4 y=4
;@roguelike_character id=enemy7 name=スライム x=3 y=4
@roguelike_character id=warehouse name=案内員 x=1 y=3 target=*warehouse
; Place the room
@roguelike_deploy_room name=0 x=0 y=0

; Give the player items (do this after initialization)
@roguelike_character id=player add_item=大きなパン
@roguelike_character id=player add_item=腹減らずの指輪 equip
@roguelike_character id=player add_item=薬草
;@roguelike_character id=player add_item=毒草
;@roguelike_character id=player add_item=倍速の草
@roguelike_character id=player add_item=ドラゴンキラー correction_value=2 equip
@roguelike_character id=player add_item=鉄の盾 equip
;@roguelike_character id=player add_item=鑑定の巻物
;@roguelike_character id=player add_item=ダメージ罠設置
@roguelike_character id=player add_item=劣化しない巻物
;@roguelike_character id=player add_item=混乱の杖 correction_value=10
@roguelike_character id=player add_item=即死の杖 correction_value=5
;@roguelike_character id=player add_item=イオナズンの巻物
@roguelike_character id=player add_item=イオナズンの巻物
;@roguelike_character id=player add_item=鑑定の巻物
;@roguelike_character id=player add_item=毒草
;@roguelike_character id=player add_item=罠避けの指輪
@roguelike_character id=player add_item=鉄の矢 correction_value=10 equip
;@roguelike_character id=player add_item=聖域の巻物
;@roguelike_character id=player add_item=エニグマの紙 correction_value=5
@roguelike_character id=player add_item=鑑定の壺 correction_value=5

@roguelike_character id=player add_money=10000

; Place stairs leading down from the starting room
@roguelike_option x=2 y=1 stairs_down

; Prepare a variable to store the label name
@eval exp="f.label = '*go_back_init'"

; Start the game
*force_store|TestDungeon
@roguelike show
@wait_roguelike_show
@roguelike start
@s

; First visit to the third stage after returning with over 2500G
*go_back_over2500_init
@roguelike hide
@wait_roguelike_hide

@eval exp="f.label = '*go_back_over2500'"

; Initialize (always initialize after returning)
@roguelike initialize

@roguelike_deploy_room name=0 x=0 y=0
@roguelike_character id=player x=1 y=2
@roguelike_option x=2 y=1 stairs_down
@roguelike_map_event x=0 y=2 target=*2nd_room

@roguelike_character id=player add_item=ドラゴンキラー correction_value=2

*force_store|InitialRoom
@roguelike_save

@roguelike show
@wait_roguelike_show
@roguelike start
@s

; Second and subsequent visits to the third stage
*go_back_over2500
@roguelike hide
@wait_roguelike_hide

; Initialize (always initialize after returning)
@roguelike initialize

@roguelike_deploy_room name=0 x=0 y=0
@roguelike_character id=player x=1 y=2
@roguelike_option x=2 y=1 stairs_down
@roguelike_map_event x=0 y=2 target=*2nd_room

*force_store|InitialRoom
@roguelike_save

@roguelike show
@wait_roguelike_show
@roguelike start
@s

; First visit to the second stage after returning with over 500G
*go_back_over500_init
@roguelike hide
@wait_roguelike_hide

@eval exp="f.label = '*go_back_over500'"

; Initialize (always initialize after returning)
@roguelike initialize

@roguelike_deploy_room name=0 x=0 y=0
@roguelike_character id=player x=1 y=2
@roguelike_option x=2 y=1 stairs_down
@roguelike_map_event x=0 y=2 target=*2nd_room

@roguelike_character id=player add_item=ドラゴンキラー correction_value=2

*force_store|InitialRoom
@roguelike_save

@roguelike show
@wait_roguelike_show
@roguelike start
@s

; Second and subsequent visits to the second stage
*go_back_over500
@roguelike hide
@wait_roguelike_hide

; Initialize (always initialize after returning)
@roguelike initialize

@roguelike_deploy_room name=0 x=0 y=0
@roguelike_character id=player x=1 y=2
@roguelike_option x=2 y=1 stairs_down
@roguelike_map_event x=0 y=2 target=*2nd_room

*force_store|InitialRoom
@roguelike_save

@roguelike show
@wait_roguelike_show
@roguelike start
@s

; Floor with the warehouse and the second dungeon
*2nd_room
@roguelike hide
@wait_roguelike_hide

@roguelike_option clear
@roguelike_deploy_room name=1 x=0 y=0
@roguelike_character id=player x=8 y=1
@roguelike_character id=warehouse name=案内員 x=4 y=1 target=*warehouse
@roguelike_map_event x=9 y=1 target=*go_back_over500

; Unlock the second dungeon if the player has returned with the treasure chest
@roguelike_has_key_item name=宝箱 target=*2nd_dungeon

*force_store|InitialRoom
@roguelike show
@wait_roguelike_show
@roguelike start
@s

*2nd_dungeon
@roguelike_character id=guide name=案内員 x=2 y=1 target=*guide

*force_store|InitialRoom
@roguelike show
@wait_roguelike_show
@roguelike start
@s

; Talk to the guide
*guide
@roguelike_option message="Would you like to enter the Mystery Dungeon?" !message_auto_hide
@roguelike_yesno yes_target=*yes_dungeon no_target=*no_dungeon
@roguelike_yesno show
@s

*yes_dungeon
@roguelike_option hide_message
@roguelike_yesno hide

@roguelike hide
@wait_roguelike_hide

; Basic settings
@roguelike_option max_floor=99
@roguelike_option room_count_min=4 room_count_max=8
@roguelike_option item_count_min=4 item_count_max=8
@roguelike_option money_count_min=1 money_count_max=3
@roguelike_option enemy_count_min=4 enemy_count_max=8
@roguelike_option trap_lower_floor=1 trap_upper_floor=99 trap_min=1 trap_max=3
@roguelike_option enemy_sleeping=20
@roguelike_option enemy_wakeup=20
@roguelike_option monster_house_rate=10
@roguelike_option go_back_target=*go_back
@roguelike_option gameover_target=*gameover
@roguelike_option return_trip
@roguelike_option shop_rate=10
@roguelike_option not_trap_triggered=20
@roguelike_option key_item_name=大きな宝箱
@roguelike_option warning_turn=1000

@roguelike next_floor

*force_store|MysteryDungeon
@roguelike show
@wait_roguelike_show
@roguelike start
@s

*no_dungeon
@roguelike_option hide_message
@roguelike_yesno hide

@roguelike start
@s

; Talk to the warehouse attendant
*warehouse
@roguelike_option message="Would you like to open the warehouse?" !message_auto_hide
@roguelike_yesno yes_target=*yes_warehouse no_target=*no_warehouse
@roguelike_yesno show
@s

*yes_warehouse
@roguelike_option hide_message
@roguelike_yesno hide

@roguelike_warehouse opacity=0
@roguelike_warehouse warehouse_storage=RoguelikeItemMenuBack.png warehouse_left=80 warehouse_top=80 warehouse_margin_left=50 warehouse_margin_top=40 warehouse_margin_right=50 warehouse_button_opacity=0
@roguelike_warehouse player_storage=RoguelikeItemMenuBack.png player_left=420 player_top=80 player_margin_left=50 player_margin_top=40 player_margin_right=50 player_button_opacity=0
@roguelike_warehouse show
@s

*no_warehouse
@roguelike_option hide_message
@roguelike_yesno hide

@roguelike start
@s

; Event for descending the stairs
*to_down
@roguelike_option message="Would you like to descend the stairs?" !message_auto_hide
@roguelike_yesno yes_target=*yes_down no_target=*no_down
@roguelike_yesno show
@s

*yes_down
@roguelike_option hide_message
@roguelike_yesno hide

@roguelike hide
@wait_roguelike_hide

@roguelike next_floor

@roguelike show
@wait_roguelike_show

@roguelike start
@s

*no_down
@roguelike_option hide_message
@roguelike_yesno hide

@roguelike start
@s

; Event for ascending the stairs
*to_up
@roguelike_option message="Would you like to ascend the stairs?" !message_auto_hide
@roguelike_yesno yes_target=*yes_up no_target=*no_up
@roguelike_yesno show
@s

*yes_up
@roguelike_option hide_message
@roguelike_yesno hide

@roguelike hide
@wait_roguelike_hide

@roguelike next_floor

@roguelike show
@wait_roguelike_show

@roguelike start
@s

*no_up
@roguelike_option hide_message
@roguelike_yesno hide

@roguelike start
@s

; Second and subsequent visits to the first stage
*go_back_init
@roguelike_option clear
@roguelike_deploy_room name=0 x=0 y=0
@roguelike_character id=player x=1 y=2
@roguelike_option x=2 y=1 stairs_down

*force_store|InitialRoom
@roguelike_save

@roguelike show
@wait_roguelike_show
@roguelike start
@s

; Returned from the dungeon
*go_back
@roguelike hide
@wait_roguelike_hide

@jump target="&f.label"
@s

; Returned after a game over
*gameover
@roguelike hide
@wait_roguelike_hide

@jump target="&f.label"
@s


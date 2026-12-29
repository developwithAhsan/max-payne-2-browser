import { belowGame, editorialResponse, missing } from "./editorial.js";
// Keep deployment-specific file hosting separate from the public site URL.
function gameOrigin(env) {
  const host = new URL(env.GAME_ASSET_ORIGIN);
  if (host.protocol !== 'https:' || host.username || host.password || host.hostname === 'maxpayne2.net' || host.hostname === 'www.maxpayne2.net') {
    throw new Error('Invalid game file host');
  }
  return host.origin;
}
const ROUTE_DATA = {"03_First_Hospital":{"ldb":"03_First_Hospital.ldb","next":"04_Warehouse","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(hospital_end);","at":126695,"in":"::startroom::initialization.end_level"},"exit":["::morgue::camera4.start"],"send":["::morgue::camera4->FSM_StartTimer(cut);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(hospital_end);"],"why":"first hop; chain morgue::camera4.start -[@589346]-> morgue::camera4.cut -[@589676]-> morgue::camera4.fadeout -[@589742]-> morgue::camera4.stop -[@589431]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(hospital_end); @126695","ff":[{"name":"Cinematic 030","t":"::intensive::t_toggle_cine_030.t_activate","send":["::intensive::t_toggle_cine_030->FSM_StartTimer(1);","MaxPayne_GameMode->GM_ChangeMotionBlur(0.8,0xccffaa,0.4,1,2);","::intensive::t_toggle_cine_030->FSM_Send(start_030);"],"direct":["player->FSM_Send(030_starts);"],"why":"trigger handler replayed; chain intensive::t_toggle_cine_030.t_activate -[@625277]-> intensive::t_toggle_cine_030.start_030 -[@625099]-> player.030_starts sends mocap_cinematic_mode_on @15011"},{"name":"Cinematic 035","t":"::surgery_area::t_035.t_activate","send":["::outside::lightning_randomizer_parent::soundtrack_controller->FSM_Switch(max_inside);","player->FSM_Send(035_starts);","::intensive_outside::siren->FSM_Send(stop);","::surgery_area::t_035->FSM_Switch(normal);"],"direct":["player->FSM_Send(035_starts);"],"why":"trigger handler replayed; chain surgery_area::t_035.t_activate -[@181158]-> player.035_starts sends mocap_cinematic_mode_on @16705"},{"name":"Cinematic 040","t":"::surgery_area::t_rain01.t_activate","send":["::intensive_outside::rain->FSM_Send(stop);","::surgery_area::040_cine_control->FSM_Send(start);","::surgery_area::t_rain01->FSM_Switch(normal);"],"direct":["player->FSM_Send(040_starts);"],"why":"trigger handler replayed; chain surgery_area::t_rain01.t_activate -[@200370]-> surgery_area::040_cine_control.start -[@153589]-> player.040_starts sends mocap_cinematic_mode_on @17961"},{"name":"Cinematic 060","t":"::lobby::Trigger_00.t_activate","send":["player->FSM_Send(060_starts);","::lobby::Trigger_00->T_Enable(false);"],"direct":["player->FSM_Send(060_starts);"],"why":"trigger handler replayed; chain lobby::trigger_00.t_activate -[@147058]-> player.060_starts sends mocap_cinematic_mode_on @19206"}]},"04_Warehouse":{"ldb":"04_Warehouse.ldb","next":"05_First_Vodka","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(warehouse_end);","at":29475,"in":"player.140_ends"},"exit":["::backside::end_cine_safetrigger.t_activate"],"send":["::backside::end_cine_safetrigger->FSM_Send(activate);"],"direct":["player->FSM_Send(140_begins);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(warehouse_end);"],"why":"trigger handler replayed; chain backside::end_cine_safetrigger.t_activate -[@69376]-> backside::end_cine_safetrigger.activate -[@69255]-> player.140_begins -[@0]-> player.140_ends sends MaxPayne_GameMode->GM_SendMessageBatch(warehouse_end); @29475","ff":[{"name":"Cinematic 100","t":"::hall01::t_cine.t_activate","send":["::hall01::t_cine->T_Enable(false);","::hall01::t_cine->FSM_StartTimer(1);","::hall01::TV_Button04->FSM_Send(start_show);","::hall01::TV_Button04->FSM_Send(toggle);","::hall01::t_cine->FSM_Send(cinematic_100);"],"direct":["::hall01::t_cine->FSM_Send(cinematic_100);"],"why":"trigger handler replayed; chain hall01::t_cine.t_activate -[@497014]-> hall01::t_cine.cinematic_100 sends mocap_cinematic_mode_on @496657"},{"name":"Cinematic 110","t":"::hall01::t_cinematic_110.t_activate","send":["::hall01::t_cinematic_110->T_Enable(false);","::hall01::t_cinematic_110->FSM_StartTimer(cine_timer);","::startroom::door_parent::d_door_to_yard::prefab::door->FSM_Send(Lock);"],"direct":["::hall01::t_cinematic_110->FSM_Send(cinematic_110);"],"why":"trigger handler replayed; chain hall01::t_cinematic_110.t_activate -[@505931]-> hall01::t_cinematic_110.cine_timer -[@506210]-> hall01::t_cinematic_110.cinematic_110 sends mocap_cinematic_mode_on @505267"},{"name":"Cinematic 130","t":"::workshop::t_cinematic_130.t_activate","send":["::workshop::t_cinematic_130->T_Enable(false);","::workshop::t_cinematic_130->FSM_Send(cinematic_130);","::hall_center::door_to_hall_center->FSM_Send(close);","::hall_center::prefab_door_panel02::prefab::panel->FSM_Send(switch_off);","::staircase::d_door_to_staircase::prefab::door->FSM_Send(Lock);","::workshop_storage::counter01->A_StopAll3DSounds(\"\");","MaxPayne_HUDMode->MPHM_FlashToColor(0x000000ff,0,0.1,0.5);"],"direct":["::workshop::t_cinematic_130->FSM_Send(cinematic_130);"],"why":"trigger handler replayed; chain workshop::t_cinematic_130.t_activate -[@291487]-> workshop::t_cinematic_130.cinematic_130 sends mocap_cinematic_mode_on @290540"},{"name":"Cinematic 135","t":"::hall01::t_cinematic_135.t_activate","send":["::hall01::t_cinematic_135->FSM_StartTimer(fade);","::hall01::t_cinematic_135->T_Enable(false);"],"direct":["::hall01::t_cinematic_135->FSM_Send(cinematic_135);"],"why":"trigger handler replayed; chain hall01::t_cinematic_135.t_activate -[@504257]-> hall01::t_cinematic_135.fade -[@505002]-> hall01::t_cinematic_135.cinematic_135 sends mocap_cinematic_mode_on @503165"}]},"05_First_Vodka":{"ldb":"05_First_Vodka.ldb","next":"06_First_Dream","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(first_vodka_end);","at":826901,"in":"::startroom::Start_FSM.end"},"exit":["::17_endroom::end_trigger.t_activate"],"send":["player->FSM_Send(170_begins);"],"direct":["::startroom::Start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(first_vodka_end);"],"why":"counter full: the line it sends on; chain 17_endroom::end_trigger.t_activate -[@138904]-> 17_endroom::end_counter.add -[@138718]-> player.170_begins -[@0]-> player.170_ends -[@37843]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(first_vodka_end); @826901","ff":[{"name":"Cinematic 160","t":"::15_lobbybar::2nd_lobby_group_death_counter.start_cine160","send":["player->FSM_Send(160_begins);"],"direct":["player->FSM_Send(160_begins);"],"why":"counter full: the line it sends on; chain 15_lobbybar::2nd_lobby_group_death_counter.start_cine160 -[@94461]-> player.160_begins sends mocap_cinematic_mode_on @34641"}]},"06_First_Dream":{"ldb":"06_First_Dream.ldb","next":"07_Maxs_Apartment","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(first_dream_end);","at":278451,"in":"::StartRoom::End_controller.timer_3_fadeout"},"exit":["::10_Interrogation::Interrogation_Master.ondeath"],"send":["::10_Interrogation::Interrogation_Master->FSM_Send(touch);"],"direct":["::StartRoom::End_controller->FSM_StartTimer(timer_3_fadeout);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(first_dream_end);"],"why":"counter full: the line it sends on; chain 10_interrogation::interrogation_master.ondeath -[@21315]-> 10_interrogation::interrogation_master.touch -[@17831]-> 10_interrogation::interrogation_master.end_interrogation -[@21127]-> startroom::end_controller.timer_0 -[@277795]-> startroom::end_controller.timer_1 -[@277923]-> startroom::end_controller.timer_2 -[@278298]-> startroom::end_controller.timer_3_fadeout sends MaxPayne_GameMode->GM_SendMessageBatch(first_dream_end); @278451","ff":[{"name":"Cinematic 190","t":"::10_Interrogation::Trigger_00.t_activate","send":["::10_Interrogation::Trigger_00->T_Enable(false);","::10_Interrogation::Interrogation_Master->FSM_StartTimer(01_cinematic_190);","player->C_RemoveAllWeapons(Empty);"],"direct":["::10_Interrogation::Interrogation_Master->FSM_StartTimer(01_cinematic_190);"],"why":"trigger handler replayed; chain 10_interrogation::trigger_00.t_activate -[@16245]-> 10_interrogation::interrogation_master.01_cinematic_190 sends mocap_cinematic_mode_on @18007"}]},"07_Maxs_Apartment":{"ldb":"07_Maxs_Apartment.ldb","next":"07_Maxs_Apartment_B","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_end);","at":33420,"in":"player.242_ends"},"exit":["::End_Room01::t_speak.t_activate"],"send":["::End_Room01::t_speak->T_Enable(false);","player->FSM_Send(242_starts);"],"direct":["player->FSM_Send(242_starts);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_end);"],"why":"trigger handler replayed; chain end_room01::t_speak.t_activate -[@1017946]-> player.242_starts -[@0]-> player.242_ends sends MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_end); @33420","ff":[{"name":"Cinematic 240","t":"::basement::t_janitor.t_activate","send":["::basement::t_janitor->T_Enable(false);","player->FSM_Send(240_starts);","::first_floor_corridor03::t_enemies->T_Enable(1);","::first_floor_corridor04::npc01_g0->FSM_Send(die);"],"direct":["player->FSM_Send(240_starts);"],"why":"trigger handler replayed; chain basement::t_janitor.t_activate -[@797570]-> player.240_starts sends mocap_cinematic_mode_on @32510"}]},"07_Maxs_Apartment_B":{"ldb":"07_Maxs_Apartment_B.ldb","next":"08_First_Address_Unknown","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_b_end);","at":24719,"in":"::yard::fsm_end_messages.end"},"exit":["::yard::t_enemies02.ondeath"],"send":["::yard::fsm_end->FSM_StartTimer(end);"],"direct":["::yard::fsm_end_messages->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_b_end);"],"why":"counter full: the line it sends on; chain yard::t_enemies02.ondeath -[@33404]-> yard::fsm_end.killed -[@89965]-> yard::fsm_end.end -[@90825]-> yard::fsm_end.end2 -[@91249]-> yard::fsm_end_messages.end sends MaxPayne_GameMode->GM_SendMessageBatch(maxs_apartment_b_end); @24719","ff":[{"name":"Cinematic 250","t":"::hall::t_hooker02.cinematic_250","send":["player->FSM_Send(250_starts);"],"direct":["player->FSM_Send(250_starts);"],"why":"first hop; chain hall::t_hooker02.cinematic_250 -[@383339]-> player.250_starts sends mocap_cinematic_mode_on @19797"}]},"08_First_Address_Unknown":{"ldb":"08_First_Address_Unknown.ldb","next":"09_Upper_East_Side","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(first_address_unknown_end);","at":271200,"in":"::startroom::initialization.end_level"},"exit":["::monas_place::door::leftside_push.t_activate"],"send":["::monas_place::door->FSM_Send(Push_Leftside);","player->FSM_Send(320_starts);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(first_address_unknown_end);"],"why":"trigger handler replayed; chain monas_place::door::leftside_push.t_activate -[@59698]-> player.320_starts -[@0]-> player.320_ends -[@18021]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(first_address_unknown_end); @271200"},"09_Upper_East_Side":{"ldb":"09_Upper_East_Side.ldb","next":"10_Police_Station","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(upper_east_side_end);","at":247402,"in":"::startroom::initialization.end_level"},"exit":["::shaft2::elevator::t_cinematique.t_activate"],"send":["::shaft2::elevator::t_cinematique->FSM_Send(start);","::shaft2::elevator::t_cinematique->FSM_Switch(triggered);","::shaft2::elevator::camera1->FSM_Switch(teleported);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(upper_east_side_end);"],"why":"trigger handler replayed; chain shaft2::elevator::t_cinematique.t_activate -[@223981]-> shaft2::elevator::t_cinematique.start -[@223701]-> shaft2::elevator::camera1.start -[@222269]-> shaft2::elevator::camera1.cut -[@222804]-> player.360_starts -[@0]-> player.360_ends -[@43601]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(upper_east_side_end); @247402","ff":[{"name":"Cinematic 350","t":"::floor23::Mesh_03::Prefab_46::prefab::door::rightside_push.t_activate","send":["::floor23::pre_combat->FSM_Send(start);"],"direct":["player->FSM_Send(350_starts);"],"why":"first hop past door/switch hops; chain floor23::mesh_03::prefab_46::prefab::door::rightside_push.t_activate -[@147098]-> floor23::mesh_03::prefab_46::prefab::door.push_rightside -[@126726]-> floor23::mesh_03::prefab_46::prefab::door.leftside_opening -[@131403]-> floor23::mesh_03::prefab_46.pre_opened -[@125384]-> floor23::pre_combat.start -[@166170]-> floor23::pre_combat.fade -[@166293]-> player.350_starts sends mocap_cinematic_mode_on @42243"}]},"10_Police_Station":{"ldb":"10_Police_Station.ldb","next":"11_Second_Address_Unknown","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch( police_station_end );","at":31185,"in":"player.420_ends"},"exit":["::garage::t_end.t_activate"],"send":["::garage::t_end->T_Enable(false);","player->FSM_Send(420_starts);","::cells::e01->C_Hide(1);","::cells::e02->C_Hide(1);","::cells::e03->C_Hide(1);","::garage::e05->C_Hide(1);","::garage::e06->C_Hide(1);","::garage::e07->C_Hide(1);","::garage::enemy1->C_Hide(1);","::garage::enemy2->C_Hide(1);","::garage::enemy3->C_Hide(1);","::garage::enemy4->C_Hide(1);"],"direct":["player->FSM_Send(420_starts);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch( police_station_end );"],"why":"trigger handler replayed; chain garage::t_end.t_activate -[@732841]-> player.420_starts -[@0]-> player.420_ends sends MaxPayne_GameMode->GM_SendMessageBatch( police_station_end ); @31185","ff":[{"name":"Cinematic 380","t":"::startroom::t_max_write_report.t_activate","send":["::startroom::t_max_write_report->T_Enable(0);","player->FSM_Send(380_starts);","::staircase::t_max_speak->T_Enable(0);","::interrogation01::t_lineup_not_yet->FSM_Switch(2);","::interrogation01::t_lineup_not_yet->T_Enable(false);"],"direct":["player->FSM_Send(380_starts);"],"why":"trigger handler replayed; chain startroom::t_max_write_report.t_activate -[@463114]-> player.380_starts sends mocap_cinematic_mode_on @21622"},{"name":"Cinematic 390","t":"::startroom::door::rightside_push.t_activate","send":["player->FSM_Send(390_starts);"],"direct":["player->FSM_Send(390_starts);"],"why":"first hop past door/switch hops; chain startroom::door::rightside_push.t_activate -[@398630]-> startroom::door.push_rightside -[@384390]-> startroom::fsm_door_cine_close.start_cine -[@383221]-> player.390_starts sends mocap_cinematic_mode_on @22918"},{"name":"Cinematic 400","t":"::cells::t_mona.t_activate","send":["::cells::t_mona->T_Enable(false);","::cells::t_mona->FSM_StartTimer(400_starts);","::interrogation01::h03->C_EnableShadow(1);","::cells::boozehound->A_StopAll3DSounds(\"Bip01 Head\");","::cells::boozehound->A_Play3DSound(police_station, dlg_1980, \"Bip01 Head\");","::cells::t_mona->FSM_StartTimer(2);","::cells::officer06->A_StopAll3DSounds(\"Bip01 Head\");","::cells::officer06->A_Play3DSound(police_station, dlg_2000, \"Bip01 Head\");","::cells::t_mona->FSM_StartTimer(3);","::cells::fsm_officer06_patrol->FSM_Send(patrol);","::cells::t_phone->FSM_Switch(off);","::cells02::officer05->A_StopAll3DSounds(\"Bip01 Head\");","::cells02::officer05->A_Play3DSound(police_station, dlg_2005, \"Bip01 Head\");"],"direct":["player->FSM_Send(400_starts);"],"why":"trigger handler replayed; chain cells::t_mona.t_activate -[@268921]-> cells::t_mona.400_starts -[@269624]-> player.400_starts sends mocap_cinematic_mode_on @24558"},{"name":"Cinematic 410","t":"::entrance_to_cells::t_bomb.t_activate","send":["player->FSM_Send(410_starts);","::entrance_to_cells::t_bomb->T_Enable(false);","::entrance_to_cells::t_phone02->FSM_Switch(1);","::entrance_to_cells::officer08->C_Hide(true);","::entrance_to_cells::officer08.AI->AI_EnableFeeling(false);","::entrance_to_cells::officer08.AI->AI_EnableSeeing(false);","::entrance_to_cells::officer08.AI->AI_EnableHearing(false);","::entrance_to_cells::officer08.AI->AI_AddCommand(ANIMATELOOPING, NOTHING, sit_idle_default);"],"direct":["player->FSM_Send(410_starts);"],"why":"trigger handler replayed; chain entrance_to_cells::t_bomb.t_activate -[@58559]-> player.410_starts sends mocap_cinematic_mode_on @28698"}]},"11_Second_Address_Unknown":{"ldb":"11_Second_Address_Unknown.ldb","next":"12_Condemned_Building","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(second_au_end);","at":56882,"in":"::startroom::initialization.end_level"},"exit":["::reception_area::t_end.t_activate"],"send":["player->FSM_Send(460_starts);","::reception_area::cleaner_boss->C_Hide(True);","::reception_area::t_end->T_Enable(false);","::reception_area::cleaner_boss->C_Hide(true);","::reception_area::cleaner_boss->C_RemoveAllWeapons(PumpShotgun);","::reception_area::cleaner_boss->C_SetCombatAnimations(true);","::reception_area::cleaner_boss->C_PickupWeapon(grenade);","::reception_area::cleaner_boss->C_PickupAmmo(grenade, 2);","::reception_area::cleaner_boss.AI->AI_SetTactic(Combat);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(second_au_end);"],"why":"trigger handler replayed; chain reception_area::t_end.t_activate -[@415975]-> player.460_starts -[@0]-> player.460_ends -[@26743]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(second_au_end); @56882","ff":[{"name":"Cinematic 440","t":"::noir_street_1::Prefab_163::prefab::door::rightside_push.t_activate","send":["player->FSM_Send(440_starts);"],"direct":["player->FSM_Send(440_starts);"],"why":"first hop past door/switch hops; chain noir_street_1::prefab_163::prefab::door::rightside_push.t_activate -[@226082]-> noir_street_1::prefab_163::prefab::door.push_rightside -[@210175]-> noir_street_1::prefab_163::prefab::door.leftside_opening -[@213648]-> noir_street_1::prefab_163.pre_opened -[@208873]-> player.440_starts sends mocap_cinematic_mode_on @25578"}]},"12_Condemned_Building":{"ldb":"12_Condemned_Building.ldb","next":"12_Condemned_Building_B","end":{"line":"Maxpayne_gamemode->GM_SendMessageBatch(condemned_building_end);","at":177780,"in":"::7_b_corridor03::Mesh_01.t_activate"},"exit":["::7_b_corridor03::Mesh_01.t_activate"],"send":["Maxpayne_gamemode->GM_SendMessageBatch(condemned_building_end);"],"force":["Maxpayne_gamemode->GM_SendMessageBatch(condemned_building_end);"],"why":"trigger handler replayed; chain 7_b_corridor03::mesh_01.t_activate sends Maxpayne_gamemode->GM_SendMessageBatch(condemned_building_end); @177780"},"12_Condemned_Building_B":{"ldb":"12_Condemned_Building_B.ldb","next":"13_Construction_Site","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(condemned_building_b_end);","at":15359,"in":"player.510_idle_at_end"},"exit":["::7_corridor_entrance::t_01.rightside_open"],"send":["player->FSM_Send(510_starts);"],"direct":["player->FSM_StartTimer(510_idle_at_end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(condemned_building_b_end);"],"why":"first hop; chain 7_corridor_entrance::t_01.rightside_open -[@684566]-> player.510_starts -[@0]-> player.510_ends -[@14225]-> player.510_idle_at_end sends MaxPayne_GameMode->GM_SendMessageBatch(condemned_building_b_end); @15359"},"13_Construction_Site":{"ldb":"13_Construction_Site.ldb","next":"13_Construction_Site_B","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(construction_site_end);","at":149835,"in":"::StartRoom::start_FSM.end"},"exit":["::endroom::level_end.t_activate"],"send":["::endroom::level_end->T_Enable(false);","::endroom::level_end->FSM_StartTimer(delay);","::StartRoom::start_FSM->FSM_Send(end);"],"direct":["::StartRoom::start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(construction_site_end);"],"why":"trigger handler replayed; chain endroom::level_end.t_activate -[@157766]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(construction_site_end); @149835"},"13_Construction_Site_B":{"ldb":"13_Construction_Site_B.ldb","next":"13_Construction_Site_C","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(construction_site_b_end);","at":310108,"in":"::startroom::Start_FSM.end"},"exit":["::room12::end_trigger.t_activate"],"send":["::room12::end_trigger->T_Enable(false);","::startroom::Start_FSM->FSM_Send(end);"],"direct":["::startroom::Start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(construction_site_b_end);"],"why":"trigger handler replayed; chain room12::end_trigger.t_activate -[@310874]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(construction_site_b_end); @310108","ff":[{"name":"Cinematic 540","t":"::yard10::t_cinematic_540.t_activate","send":["::yard10::t_cinematic_540->T_Enable(false);","::yard10::t_cinematic_540->FSM_StartTimer(1);","::yard10::t_cinematic_540->FSM_Switch(mona_been_here);","player->FSM_Send(540_starts);","::yard10::Mesh_113->T_Enable(true);","::yard10::max_ragdoll->C_Hide(true);"],"direct":["player->FSM_Send(540_starts);"],"why":"trigger handler replayed; chain yard10::t_cinematic_540.t_activate -[@54424]-> player.540_starts sends mocap_cinematic_mode_on @27294"}]},"13_Construction_Site_C":{"ldb":"13_Construction_Site_C.ldb","next":"14_Second_Dream","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(construction_site_c_end);","at":105190,"in":"::Startroom::initialization.end"},"exit":["::second_yard::elevator::t_move.t_activate"],"send":["::yard_1::Max->FSM_Send(stop);","MaxPayne_GameMode->A_PlayMusic(04_choice);","::second_yard::e2.AI->AI_StopScripting();","::second_yard::e2.AI->AI_AddCommand(RUN, NOTHING, ::last_hall::escape_point);","::second_yard::e2.AI->AI_AddCommand(STAND, NOTHING, \"\");","::second_yard::e4.AI->AI_StopScripting();","::second_yard::e4.AI->AI_AddCommand(RUN, NOTHING, ::last_hall::escape_point01);","::second_yard::e4.AI->AI_AddCommand(STAND, NOTHING, \"\");","::last_hall::combat01::e1.AI->AI_StopScripting();","::last_hall::combat01::e1.AI->AI_AddCommand(RUN, NOTHING, ::last_hall::escape_point02);","::last_hall::combat01::e1.AI->AI_AddCommand(STAND, NOTHING, \"\");","::last_hall::combat01::e3.AI->AI_StopScripting();","::last_hall::combat01::e3.AI->AI_AddCommand(RUN, NOTHING, ::last_hall::escape_point);","::last_hall::combat01::e3.AI->AI_AddCommand(STAND, NOTHING, \"\");","::second_yard::elevator->DO_Animate(up);","::second_yard::elevator::t_move->FSM_Switch(up);","::second_yard::elevator::t_move->T_Enable(false);","::second_yard::elevator::t_move->FSM_StartTimer(1);","::second_yard::elevator::t_move->FSM_Switch(down);","::second_yard::elevator->DO_Animate(down);","::second_yard::elevator::t_move->T_Enable(false);","player->A_StopAll3DSounds(\"\");","player->A_Play3DSound(construction_site, dlg_1510_mona, \"\");","MaxPayne_GameMode->A_PlaySound(construction_site,dlg_1510_max);","player->FSM_Send(550_starts);"],"direct":["::Startroom::initialization->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(construction_site_c_end);"],"why":"trigger handler replayed; chain second_yard::elevator::t_move.t_activate -[@206733]-> player.550_starts -[@0]-> player.550_ends -[@25991]-> startroom::initialization.end sends MaxPayne_GameMode->GM_SendMessageBatch(construction_site_c_end); @105190"},"14_Second_Dream":{"ldb":"14_Second_Dream.ldb","next":"15_Second_Hospital","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(second_dream_end);","at":44340,"in":"::15_endroom::Big_trigger.06_exit"},"exit":["::15_endroom::Trigger_01.t_activate"],"send":["::15_endroom::Trigger_01->T_Enable(false);","::15_endroom::Big_trigger->A_StopAll3DSounds(\"\");","::15_endroom::Trigger_01->FSM_StartTimer(timer_0);","::15_endroom::Trigger_01->FSM_StartTimer(timer_1);","::15_endroom::Trigger_01->FSM_StartTimer(timer_2);","::15_endroom::Trigger_01->FSM_StartTimer(timer_3);","::15_endroom::Trigger_01->FSM_StartTimer(timer_4);","::15_endroom::Big_trigger->FSM_StartTimer(pausealltimers);"],"direct":["::15_endroom::Big_trigger->FSM_StartTimer(06_exit);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(second_dream_end);"],"why":"trigger handler replayed; chain 15_endroom::trigger_01.t_activate -[@41699]-> 15_endroom::trigger_01.timer_4 -[@42175]-> 15_endroom::big_trigger.03_shoot -[@43599]-> 15_endroom::big_trigger.04_shoot2 -[@43875]-> 15_endroom::big_trigger.05_stopshooting -[@44234]-> 15_endroom::big_trigger.06_exit sends MaxPayne_GameMode->GM_SendMessageBatch(second_dream_end); @44340"},"15_Second_Hospital":{"ldb":"15_Second_Hospital.ldb","next":"16_Second_Vodka","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(second_hospital_end);","at":75264,"in":"::startroom::initialization.end_level"},"exit":["::garage::end_trigger.t_activate"],"send":["::garage::Mesh_23::Mesh_22::camera1->FSM_Send(start);","::garage::end_trigger->T_Enable(false);","::garage::commando_5->C_Hide(true);","::garage::commando_5->C_SetCombatAnimations(true);","::garage::commando_5->C_RemoveAllWeapons(MP5);","::garage::commando_5->C_PickupWeapon(grenade);","::garage::commando_5->C_PickupAmmo(grenade, 2);","::garage::commando_5.AI->AI_SetTactic(CoverCombat);","::garage::commando_5.AI->AI_SetTarget(PLAYER_GROUP);"],"direct":["::startroom::initialization->FSM_Send(end_level);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(second_hospital_end);"],"why":"trigger handler replayed; chain garage::end_trigger.t_activate -[@124569]-> garage::mesh_23::mesh_22::camera1.start -[@85664]-> garage::mesh_23::mesh_22::camera1.cut -[@86364]-> garage::mesh_23::mesh_22::camera1.door -[@86506]-> garage::mesh_23::mesh_22::camera1.last_timer -[@86594]-> garage::end_cine_control.stop -[@85051]-> startroom::initialization.end_level sends MaxPayne_GameMode->GM_SendMessageBatch(second_hospital_end); @75264"},"16_Second_Vodka":{"ldb":"16_Second_Vodka.ldb","next":"17_Crackhouse","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(Second_Vodka_end);","at":1225453,"in":"::startroom::Start_FSM.end"},"exit":["::15_back::Prefab_94::prefab::collision01.ondeath"],"send":["::16_office::camera1->FSM_Send(start);"],"direct":["::startroom::Start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(Second_Vodka_end);"],"why":"counter full: the line it sends on; chain 15_back::prefab_94::prefab::collision01.ondeath -[@74022]-> 16_office::end_death_counter.add -[@368020]-> 16_office::end_death_counter.delay -[@368205]-> 16_office::camera1.start -[@394580]-> 16_office::camera1.cut -[@395348]-> 16_office::camera2.start -[@393695]-> 16_office::camera2.cut -[@394184]-> 16_office::camera3.start -[@393021]-> 16_office::camera3.cut -[@393532]-> 16_office::camera4.start -[@392575]-> 16_office::camera4.cut -[@392896]-> 16_office::camera5.start -[@391947]-> 16_office::camera5.cut -[@392272]-> 16_office::camera5.stop -[@392095]-> 16_office::camera5.fade_delay -[@392452]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(Second_Vodka_end); @1225453"},"17_Crackhouse":{"ldb":"17_Crackhouse.ldb","next":"18_Gognittis_Lot","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(crackhouse_end);","at":35919,"in":"player.630_ends"},"exit":["::alley_last05::Max_in_out_state::trigger_out.t_activate"],"send":["::alley_last03::fsm_end->FSM_Send(check);"],"direct":["player->FSM_Send(630_starts);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(crackhouse_end);"],"why":"first hop past door/switch hops; chain alley_last05::max_in_out_state::trigger_out.t_activate -[@382209]-> alley_last05::max_in_out_state.out -[@381681]-> alley_last05::max_in_out_state.max_went_in -[@381025]-> alley_last03::fsm_end.check -[@179009]-> alley_last03::fsm_end.end -[@179195]-> player.630_starts -[@0]-> player.630_ends sends MaxPayne_GameMode->GM_SendMessageBatch(crackhouse_end); @35919","ff":[{"name":"Cinematic 620","t":"::StartRoom_cine::t_cine.t_activate","send":["::StartRoom_cine::t_cine->T_Enable(false);","player->FSM_Send(620_starts);"],"direct":["player->FSM_Send(620_starts);"],"why":"trigger handler replayed; chain startroom_cine::t_cine.t_activate -[@561113]-> player.620_starts sends mocap_cinematic_mode_on @35022"}]},"18_Gognittis_Lot":{"ldb":"18_Gognittis_Lot.ldb","next":"19_Third_Address_Unknown","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(gognittis_lot_end);","at":929070,"in":"::startroom::start_fsm.end"},"exit":["::Backstreet::rain_street.open"],"send":["::end_room::camera2->FSM_Send(start);"],"direct":["::startroom::start_fsm->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(gognittis_lot_end);"],"why":"first hop; chain backstreet::rain_street.open -[@1823762]-> end_room::camera2.start -[@861895]-> end_room::camera2.cut -[@862490]-> end_room::camera3.start -[@860049]-> end_room::camera3.cut -[@860900]-> end_room::camera3.stop -[@860492]-> end_room::camera3.end_delay -[@860959]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(gognittis_lot_end); @929070"},"19_Third_Address_Unknown":{"ldb":"19_Third_Address_Unknown.ldb","next":"20_Third_Dream","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(third_au_end);","at":489383,"in":"::monas_place::camera3.stop"},"exit":["::backdrops_vortex::backdrop::Mesh_01::fire02::fire_large.down"],"send":["::monas_place::camera3->FSM_Send(stop);"],"direct":["::monas_place::camera3->FSM_Send(stop);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(third_au_end);"],"why":"first hop; chain backdrops_vortex::backdrop::mesh_01::fire02::fire_large.down -[@702770]-> monas_place::camera3.stop sends MaxPayne_GameMode->GM_SendMessageBatch(third_au_end); @489383"},"20_Third_Dream":{"ldb":"20_Third_Dream.ldb","next":"21_The_Manor","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(third_dream_end);","at":18856,"in":"player.700_ends"},"exit":["::10_end_corridor::Trigger_00.t_activate"],"send":["player->FSM_Send(700_starts);"],"direct":["player->FSM_Send(700_starts);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(third_dream_end);"],"why":"trigger handler replayed; chain 10_end_corridor::trigger_00.t_activate -[@20368]-> player.700_starts -[@0]-> player.700_ends sends MaxPayne_GameMode->GM_SendMessageBatch(third_dream_end); @18856"},"21_The_Manor":{"ldb":"21_The_Manor.ldb","next":"21_The_Manor_B","end":{"line":"MaxPayne_GameMode->GM_SendMessageBatch(manor_end);","at":144094,"in":"::startroom::Start_FSM.end"},"exit":["::backyard::Max_in_out_state::trigger_out.t_activate"],"send":["::backyard::end_trigger->FSM_StartTimer(end_timer);"],"direct":["::startroom::Start_FSM->FSM_Send(end);"],"force":["MaxPayne_GameMode->GM_SendMessageBatch(manor_end);"],"why":"counter full: the line it sends on; chain backyard::max_in_out_state::trigger_out.t_activate -[@349004]-> backyard::max_in_out_state.out -[@348508]-> backyard::max_in_out_state.max_went_in -[@347754]-> backyard::end_trigger.add -[@349147]-> backyard::end_trigger.end_timer -[@349423]-> player.740_begins -[@0]-> player.740_ends -[@47988]-> startroom::start_fsm.end sends MaxPayne_GameMode->GM_SendMessageBatch(manor_end); @144094","ff":[{"name":"Cinematic 720","t":"::entrance::manor_explosive2::prefab::detonator.ondeath","send":["player->FSM_Send(720_begins);"],"direct":["player->FSM_Send(720_begins);"],"why":"counter full: the line it sends on; chain entrance::manor_explosive2::prefab::detonator.ondeath -[@1546607]-> right_smallyard::total_group_death_counter_for_yard_cinematic.add -[@1440800]-> right_smallyard::total_group_death_counter_for_yard_cinematic.delay -[@1441074]-> player.720_begins sends mocap_cinematic_mode_on @46454"}]},"21_The_Manor_B":{"ldb":"21_The_Manor_B.ldb","next":null,"end":{"line":"::end_combat::end_message_machine->FSM_Send(start_end_sequence);","at":193972,"in":"::end_combat::shake_dummy1::shake_dummy2::end_camera8.stop"},"exit":["::end_combat::basket2::hole_intact.ondeath"],"send":["::end_combat::cinematic_start_safetrigger->FSM_Send(start_end_cinematic);"],"direct":["::end_combat::shake_dummy1::shake_dummy2::end_camera8->FSM_Send(stop);"],"force":["::end_combat::end_message_machine->FSM_Send(start_end_sequence);"],"why":"counter full: the line it sends on; chain end_combat::basket2::hole_intact.ondeath -[@255478]-> end_combat::cinematic_start_safetrigger.start_end_cinematic -[@260099]-> end_combat::end_camera1.start -[@208688]-> end_combat::end_camera1.cut -[@209381]-> end_combat::end_camera2.start -[@209663]-> end_combat::end_camera2.cut -[@210059]-> end_combat::end_camera3.start -[@204585]-> end_combat::end_camera3.cut -[@204811]-> end_combat::end_camera4.start -[@196063]-> end_combat::end_camera4.cut -[@196634]-> end_combat::end_camera5.start -[@195683]-> end_combat::end_camera5.cut -[@195871]-> end_combat::end_camera6.start -[@201856]-> end_combat::end_camera6.cut -[@202600]-> end_combat::shake_dummy1::shake_dummy2::end_camera8.start -[@193733]-> end_combat::shake_dummy1::shake_dummy2::end_camera8.cut -[@194166]-> end_combat::shake_dummy1::shake_dummy2::end_camera8.stop sends ::end_combat::end_message_machine->FSM_Send(start_end_sequence); @193972"}};
const MAP_CACHE_KEY = new Request("https://mp2-proxy-internal.invalid/v1/asset-map");
const LOADING_JS_OVERRIDE = String.raw`// Loading experience for the browser shell. Progress reflects real engine and game startup signals.
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const boot = $('boot'), lvl = $('lvl');
  if (!boot || !lvl) return;

  const t0 = performance.now();
  const EST_RAW = window.RN_RAW || 160 * 1048576;
  const S = {
    dl:{got:0,total:0,done:false,rawKnown:false},
    compiled:false,instAt:0,startAt:0,
    img:{n:0,count:0,got:0,bytes:0},
    snap:false,snapGot:0,snapTotal:0,data:false,first:false,sub:''
  };
  // Weighted phases: engine download 55%, engine compile 10%, game data 20%, first startup 15%.
  // Each value is sourced from the game's real loader hooks; no timed/demo progress is used.
  const ST = [
    ['dl','Preparing game files...'],
    ['compile','Starting game engine...'],
    ['data','Loading game resources...'],
    ['start','Almost there...']
  ];
  const wantMovies = new URLSearchParams(location.search).get('movies') === '1';
  const stageEl = $('b-stage');
  const percentEl = $('b-percent');
  const barEl = $('b-bar');
  const hintEl = $('b-hint');
  const etaEl = $('b-eta');
  const trackEl = document.querySelector('.track');
  const tipText = $('b-tip');
  let timer = 0, bootGone = false, tipTimer = 0, tipIndex = -1, rainFrame = 0;

  const tips = [
    'Shootdodge through doorways to get the first shot on waiting enemies.',
    'Kills made in Bullet Time help you keep it going. Stay aggressive.',
    'Painkillers heal over time, so take them before you are nearly down.',
    'Reload before entering a new room.',
    'Listen to enemies talking. They often give away their position.'
  ];

  function setTip(index) {
    if (!tips.length || !tipText) return;
    tipIndex = (index + tips.length) % tips.length;
    tipText.textContent = tips[tipIndex];
  }
  function nextTip() { setTip(tipIndex + 1); }
  function startTips() {
    if (tipTimer) return;
    setTip(0);
    tipTimer = setInterval(nextTip, 4000);
  }
  function stopTips() {
    clearInterval(tipTimer);
    tipTimer = 0;
  }

  const frac = () => {
    const f = {};
    f.dl = S.dl.total ? Math.min(1, S.dl.got / S.dl.total) : 0;
    f.compile = S.compiled ? 1 : S.dl.done ? .5 : 0;
    f.data = S.data ? 1
      : S.snapTotal ? Math.min(.97, S.snapGot / S.snapTotal)
      : S.snap ? .5
      : S.img.bytes ? Math.min(.97, S.img.got / S.img.bytes) : 0;
    f.start = S.first ? 1
      : S.instAt ? 1 - Math.exp(-(performance.now() - S.instAt) / 6000) : 0;
    return f;
  };
  const clock = n => {
    n = Math.max(0,Math.ceil(n));
    const h = Math.floor(n / 3600), m = Math.floor((n % 3600) / 60), s = n % 60;
    if (h) return h + ' hr ' + m + ' min left';
    if (m) return m + ' min ' + s + ' sec left';
    return s + ' sec left';
  };
  const elapsedClock = n => {
    n = Math.max(0,Math.floor(n));
    return String(Math.floor(n / 60)).padStart(2,'0') + ':' + String(n % 60).padStart(2,'0');
  };

  function overallProgress(f) {
    return Math.max(0,Math.min(1,
      f.dl * .55 +
      f.compile * .10 +
      f.data * .20 +
      f.start * .15
    ));
  }

  function paint() {
    if (bootGone) return;
    const f = frac();
    const cur = ST.find(([key]) => f[key] < 1) || ST[3];
    const key = cur[0];
    let label = cur[1];
    if (key === 'start' && !S.startAt) S.startAt = performance.now();
    if (key === 'data' && S.snap) label = 'Restoring saved game data...';
    if (key === 'start' && S.sub) label = S.sub;

    const progress = overallProgress(f);
    const percent = Math.floor(progress * 100);
    const elapsed = (performance.now() - t0) / 1000;
    const startElapsed = S.startAt ? (performance.now() - S.startAt) / 1000 : 0;

    if (barEl) barEl.style.width = percent + '%';
    if (stageEl) stageEl.textContent = label;
    if (percentEl) percentEl.textContent = percent + '%';
    if (trackEl) trackEl.setAttribute('aria-valuenow',String(percent));
    if (hintEl) hintEl.textContent = key === 'start'
      ? 'Startup time ' + elapsedClock(startElapsed)
      : 'Elapsed ' + elapsedClock(elapsed);

    if (etaEl) {
      if (elapsed > 2 && progress > .015 && progress < .995) {
        etaEl.textContent = clock((elapsed / progress) * (1 - progress));
      } else if (progress >= .995) {
        etaEl.textContent = 'Almost ready';
      } else {
        etaEl.textContent = 'Calculating time...';
      }
    }
    boot.dataset.stage = key;
  }

  function hideBoot() {
    if (bootGone) return;
    bootGone = true;
    clearInterval(timer);
    stopTips();
    if (rainFrame) cancelAnimationFrame(rainFrame);
    boot.classList.add('off');
    setTimeout(() => { boot.style.display = 'none'; }, 420);
  }

  // Subtle rain overlay, matching the supplied reference. It stops as soon as the boot screen ends.
  function startRain() {
    const canvas = $('rain');
    if (!canvas || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0;
    const drops = Array.from({length:110},() => ({
      x:Math.random(),y:Math.random(),speed:.008 + Math.random() * .012
    }));
    const resize = () => {
      w = canvas.width = Math.max(1,window.innerWidth);
      h = canvas.height = Math.max(1,window.innerHeight);
    };
    resize();
    window.addEventListener('resize',resize,{passive:true});
    const draw = () => {
      if (bootGone) return;
      ctx.clearRect(0,0,w,h);
      ctx.strokeStyle = 'rgba(190,205,215,.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const d of drops) {
        d.y = (d.y + d.speed) % 1;
        const x = d.x * w, y = d.y * h;
        ctx.moveTo(x,y);
        ctx.lineTo(x - 3,y + 18);
      }
      ctx.stroke();
      rainFrame = requestAnimationFrame(draw);
    };
    rainFrame = requestAnimationFrame(draw);
  }

  // Mission overlay: only the mission title, status, and one simple bar remain.
  let lvlTick = 0, lvlSince = 0, lvlWas = '';
  const NAME = id => id ? id.replace(/^\d+_/,'').replace(/_[BC]$/,'').replace(/_/g,' ').replace(/\bMaxs\b/,"Max's") : '';
  const guestLevel = () => { try { return window.MPFF?.read?.()?.level || ''; } catch { return ''; } };
  const lvlName = $('lvl-name'), lvlStatus = $('lvl-status');
  function paintLevel(name) {
    if (lvlName) lvlName.textContent = name ? NAME(name) : 'Preparing mission';
    const elapsed = (performance.now() - lvlSince) / 1000;
    if (lvlStatus) lvlStatus.textContent = elapsed > 40
      ? 'This mission is taking longer than usual. Keep the tab open while it finishes.'
      : 'Preparing level data and resources';
  }
  function lvlStart() {
    lvlSince = performance.now();
    lvlWas = new URLSearchParams(location.search).get('level') || guestLevel();
    paintLevel(lvlWas);
    lvl.classList.add('on');
    clearInterval(lvlTick);
    lvlTick = setInterval(() => {
      const g = guestLevel();
      if (g && g !== lvlWas) lvlWas = g;
      paintLevel(lvlWas);
    },500);
  }
  function lvlEnd() {
    clearInterval(lvlTick);
    lvl.classList.remove('on');
  }

  window.MPLoad = {
    wasm(p) {
      p.then(r => {
        if (!r.ok || !r.body) return;
        const enc = r.headers.get('Content-Encoding');
        const cl = +r.headers.get('Content-Length') || 0;
        const raw = +r.headers.get('X-Raw-Length') || 0;
        S.dl.rawKnown = raw > 0 || (!enc && cl > 0);
        S.dl.total = raw || (!enc && cl) || EST_RAW;
        const rd = r.clone().body.getReader();
        (async () => {
          for (;;) {
            const {done,value} = await rd.read();
            if (done) break;
            S.dl.got += value.length;
            if (S.dl.got > S.dl.total) S.dl.total = Math.ceil(S.dl.got * 1.02);
          }
          if (!S.dl.rawKnown && S.dl.got) S.dl.total = S.dl.got;
          S.dl.done = true;
        })().catch(() => { S.dl.done = true; });
      }).catch(() => {});
      return p;
    },
    imgs(count,bytes) { S.img.count = count; S.img.bytes = bytes; },
    img(n) { S.img.n++; S.img.got += n; },
    snap() { S.snap = true; },
    snapBytes(got,total) { S.snap = true; S.snapGot = got; S.snapTotal = total; paint(); },
    dataDone() { S.data = true; },
    onLine(s) {
      if (/^\[boot\] wasm instantiated/.test(s)) {
        S.compiled = true;
        S.instAt = performance.now();
      } else if (/^files: game probes /.test(s)) {
        S.sub = 'Loading scripts & shaders...';
      } else if (/^files: virtual data\/menu\/menu\.txt ready/.test(s)) {
        S.sub = 'Preparing main menu...';
      } else if (/^snap: (menu active|first restored frame)|^settings: menu mode|^RN_JUMP: menu active/.test(s)) {
        S.first = true;
        paint();
        hideBoot();
      } else if (/^\[gpu\] first frame on screen/.test(s)) {
        if (wantMovies || S.snap) {
          S.first = true;
          paint();
          hideBoot();
        } else {
          S.sub = S.sub || 'Initializing game engine...';
          setTimeout(() => {
            if (!bootGone) {
              S.first = true;
              paint();
              hideBoot();
            }
          },25000);
        }
      } else if (/^level load: start/.test(s)) {
        S.first = true;
        paint();
        hideBoot();
        lvlStart();
      } else if (/^level load: done/.test(s)) {
        lvlEnd();
      } else if (window.gateStop?.test(s)) {
        hideBoot();
        lvlEnd();
      }
    }
  };

  boot.addEventListener('mp2-stop-loading', hideBoot, {once:true});
  startTips();
  startRain();
  timer = setInterval(paint,120);
  paint();
})();`;

function isolated(response, noCache = false) {
  const headers = new Headers(response.headers);
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  if (noCache) headers.set("Cache-Control", "no-store");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

async function getAssetMap(ORIGIN) {
  const cache = caches.default;
  const cached = await cache.match(MAP_CACHE_KEY);
  if (cached) return cached.json();

  const response = await fetch(ORIGIN + "/", {
    headers: { "Accept": "text/html", "User-Agent": "MP2-Cloudflare-Asset-Proxy/1.0" },
    redirect: "follow"
  });
  if (!response.ok) {
    throw new Error("Upstream homepage returned HTTP " + response.status);
  }

  const html = await response.text();
  const find = (pattern, label) => {
    const match = html.match(pattern);
    if (!match) throw new Error("Could not discover upstream " + label + " on the game file host");
    return "/" + match[0].replace(/^\/+/, "");
  };

  const map = {
    gameIndex: find(/game-files\.[a-f0-9]{8,64}\.json/i, "game-file index"),
    imageIndex: find(/img-files\.[a-f0-9]{8,64}\.json/i, "image index"),
    engineJs: find(/out\/maxpayne2\.[a-f0-9]{8,64}\.js/i, "engine JavaScript"),
    engineWasm: find(/out\/maxpayne2\.[a-f0-9]{8,64}\.wasm/i, "WebAssembly engine"),
    discoveredAt: new Date().toISOString()
  };

  await cache.put(MAP_CACHE_KEY, new Response(JSON.stringify(map), {
    headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=300" }
  }));
  return map;
}

function upstreamPath(path, map) {
  if (/^\/game-files(?:\.[a-f0-9]{8,64})?\.json$/i.test(path)) return map.gameIndex;
  if (/^\/img-files(?:\.[a-f0-9]{8,64})?\.json$/i.test(path)) return map.imageIndex;
  if (/^\/out\/maxpayne2(?:\.[a-f0-9]{8,64})?\.js$/i.test(path)) return map.engineJs;
  if (/^\/out\/maxpayne2(?:\.[a-f0-9]{8,64})?\.wasm$/i.test(path)) return map.engineWasm;
  return path;
}

function isProxyPath(path) {
  if (/^\/(game|img|movies|packs|snap)\//.test(path)) return true;
  if (/^\/out\/maxpayne2(?:\.[a-f0-9]{8,64})?\.(js|wasm)$/i.test(path)) return true;
  if (/^\/(game-files|img-files)(?:\.[a-f0-9]{8,64})?\.json$/i.test(path)) return true;
  return ["/packs.tsv", "/snaps.json", "/game-z.json", "/save-files.json"].includes(path);
}

async function checkUpstream(ORIGIN) {
  const map = await getAssetMap(ORIGIN);
  const root = await fetch(ORIGIN + "/", { method: "HEAD" });
  const requestHead = (path) => fetch(ORIGIN + path, { method: "HEAD", redirect: "follow" });
  const [gameIndex, imageIndex, engineJs, engineWasm] = await Promise.all([
    fetch(ORIGIN + map.gameIndex),
    fetch(ORIGIN + map.imageIndex),
    requestHead(map.engineJs),
    requestHead(map.engineWasm)
  ]);

  let gameCount = null;
  let imageCount = null;
  let gameRange = null;
  if (gameIndex.ok) {
    const files = await gameIndex.json();
    gameCount = Array.isArray(files) ? files.length : null;
    if (Array.isArray(files) && files.length && typeof files[0][0] === "string") {
      const first = files[0][0].replace(/^\/+/, "");
      const range = await fetch(ORIGIN + "/game/" + first, {
        headers: { "Range": "bytes=0-1023" },
        redirect: "follow"
      });
      gameRange = {
        status: range.status,
        contentRange: range.headers.get("content-range"),
        bytes: Number(range.headers.get("content-length") || 0)
      };
      await range.body?.cancel();
    }
  }
  if (imageIndex.ok) {
    const files = await imageIndex.json();
    imageCount = Array.isArray(files) ? files.length : null;
  }

  return {
    homepage: { status: root.status },
    gameIndex: { path: map.gameIndex, status: gameIndex.status, entries: gameCount },
    imageIndex: { path: map.imageIndex, status: imageIndex.status, entries: imageCount },
    engineJavaScript: { path: map.engineJs, status: engineJs.status, type: engineJs.headers.get("content-type") },
    engineWasm: { path: map.engineWasm, status: engineWasm.status, type: engineWasm.headers.get("content-type"), encoding: engineWasm.headers.get("content-encoding") },
    gameRange
  };
}


function pageResponse(original, html, status) {
  const headers = new Headers(original?.headers || {});
  for (const h of ["content-length", "content-encoding", "content-md5", "etag", "last-modified"]) headers.delete(h);
  headers.set("Content-Type", "text/html; charset=utf-8");
  headers.set("Cache-Control", "no-cache");
  return new Response(html, { status: status || original?.status || 200, headers });
}

function notFoundPage() {
  return pageResponse(null, missing, 404);
}

const HOME_CSS = [
  'html,body{height:auto!important;min-height:100%;overflow-x:hidden!important;overflow-y:auto!important;overscroll-behavior-y:auto!important}',
  'body{margin:0!important;background:#08090b!important;color:#e9e4d8!important}',
  '#game-stage{position:relative!important;display:block;width:100%;height:100vh;height:100svh;height:100dvh;min-height:320px;overflow:hidden;isolation:isolate;transform:translateZ(0);background:#000;z-index:1}',
  '#game-stage:fullscreen{position:fixed!important;inset:0!important;width:100%!important;height:100%!important;min-height:0!important;z-index:2147483000!important;background:#000}',
  '#game-stage #screen{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:contain!important}',
  '#game-stage #boot,#game-stage #lvl,#game-stage #log,#game-stage #rotate,#game-stage #coi{position:absolute!important}',
  '#game-stage #boot,#game-stage #log,#game-stage #coi{inset:0!important}',
  '#game-stage #rotate{inset:0!important;width:100%!important;height:100%!important}',
  '#game-stage #lvl{left:50%!important;bottom:max(18px,calc(env(safe-area-inset-bottom) + 12px))!important}',
  '#game-stage #touch{position:absolute!important;inset:0!important;width:100%!important;height:100%!important}',
  '#game-stage #fsguide{position:absolute!important;inset:0!important}',
  '#game-stage #hint,#game-stage #hintmk{position:absolute!important}',
  '#game-stage #mpff{position:absolute!important;inset:0!important}',
  '#game-stage #mp2-badge{position:absolute!important}',
  '#game-stage #mp2-drawer{position:absolute!important}',
  '#game-stage #touch[hidden]{display:none!important}',
  '#game-stage #touch .menu-bar .fs{display:none!important}',
  '#mp2-game-controls{position:absolute;z-index:260;top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));display:flex;gap:7px;align-items:center}',
  '#mp2-game-controls button{width:40px;height:40px;display:grid;place-items:center;padding:0;border:1px solid #ffffff55;border-radius:7px;background:#08090bd9;color:#f3efe6;box-shadow:0 3px 14px #0009;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);font:700 10px/1 system-ui,sans-serif;letter-spacing:.04em;cursor:pointer;touch-action:manipulation}',
  '#mp2-game-controls button:hover,#mp2-game-controls button:focus-visible{border-color:#e04a3d;outline:2px solid #e04a3d;outline-offset:2px}',
  '#mp2-game-controls button svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
  '#mp2-touch-toggle{display:none!important}',
  'html[data-device="phone"] #mp2-touch-toggle,html[data-device="tablet"] #mp2-touch-toggle{display:grid!important;width:auto!important;min-width:68px!important;padding:0 8px!important}',
  '#mp2-cloudflare-panel{position:absolute;right:0;top:48px;width:min(280px,calc(100vw - 24px));padding:14px 16px;background:#101216f2;border:1px solid #ffffff35;border-left:3px solid #e04a3d;border-radius:8px;color:#d6d8dc;font:13px/1.5 system-ui,sans-serif;box-shadow:0 12px 30px #000b}',
  '#mp2-cloudflare-panel[hidden]{display:none}',
  '#mp2-fs-hint{position:absolute;z-index:255;left:50%;top:calc(env(safe-area-inset-top) + 58px);transform:translateX(-50%);max-width:calc(100% - 24px);padding:8px 13px;background:#08090be8;border:1px solid #ffffff35;border-radius:7px;color:#f3efe6;font:600 12px/1.35 system-ui,sans-serif;text-align:center;opacity:0;pointer-events:none;transition:opacity .2s}',
  '#mp2-fs-hint.on{opacity:1}',
  '#mp2-scroll-hint{display:none}',
  'html[data-device="phone"] #mp2-scroll-hint,html[data-device="tablet"] #mp2-scroll-hint{position:absolute;z-index:230;left:50%;bottom:max(7px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:7px;padding:5px 11px;border:1px solid #ffffff2a;border-radius:999px;background:linear-gradient(180deg,#08090b55,#08090bd9);color:#d9dadd;font:700 9px/1.2 system-ui,sans-serif;letter-spacing:.16em;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:ns-resize}',
  '#mp2-scroll-hint svg{width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2}',
  '#game-stage:fullscreen #mp2-scroll-hint{display:none!important}',
  '@media(max-width:520px){#mp2-game-controls{gap:5px}#mp2-game-controls button{width:36px;height:36px}#mp2-touch-toggle{min-width:62px!important}}',
  '@media(prefers-reduced-motion:reduce){#mp2-fs-hint{transition:none}}',
  "#game-stage #boot{display:flex;align-items:center;justify-content:center;padding:max(18px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left));background:radial-gradient(ellipse at 50% 0%,#271514 0%,#101012 44%,#050506 100%);overflow:auto}",
  "#game-stage #boot .b-in{width:min(980px,100%);max-height:100%;margin:auto;text-align:left;padding:clamp(14px,2.5vw,26px);border:1px solid #ffffff20;border-radius:12px;background:linear-gradient(140deg,#151416f5,#0a0b0df7 72%);box-shadow:0 24px 80px #000b,inset 0 1px #ffffff12;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}",
  "#boot .boot-topline{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:14px;border-bottom:1px solid #ffffff1c;color:#aeb2bb;font:700 10px/1.2 ui-monospace,monospace;letter-spacing:.15em}",
  "#boot .boot-brand{color:#f4efe7;font-size:11px;letter-spacing:.19em}#boot .boot-brand i{margin-left:8px;color:#e04a3d;font-style:normal}",
  "#boot .boot-top-status{color:#838995;text-align:right}",
  "#boot .boot-hero{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(220px,.88fr);gap:clamp(16px,3vw,30px);align-items:center;padding:clamp(16px,2.5vw,26px) 0}",
  "#boot .boot-art{position:relative;min-width:0;aspect-ratio:16/9;overflow:hidden;border:1px solid #ffffff2a;border-radius:8px;background:#070708;box-shadow:0 12px 30px #0009}",
  "#boot .boot-art:before{content:\"\";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,#06060812,#07080b18 50%,#07080b9c),linear-gradient(0deg,#050506b8,transparent 45%)}",
  "#boot .boot-art img{display:block;width:100%;height:100%;object-fit:cover;filter:contrast(1.06) saturate(.72);animation:boot-photo-drift 16s ease-in-out infinite alternate}",
  "#boot .boot-art span{position:absolute;left:14px;bottom:12px;z-index:2;color:#fff;font:800 11px/1.2 system-ui,sans-serif;letter-spacing:.24em;text-shadow:0 2px 6px #000}",
  "#boot .boot-eyebrow{color:#e04a3d;font:700 10px/1.3 ui-monospace,monospace;letter-spacing:.22em}",
  "#boot .boot-copy h1{margin:8px 0 0;color:#f4efe7;font:900 clamp(36px,6vw,62px)/.98 system-ui,sans-serif;letter-spacing:-.055em;text-transform:uppercase}",
  "#boot .boot-copy .b-sub{margin-top:12px;color:#e04a3d;font:800 12px/1.2 system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase}",
  "#boot .boot-copy p{margin:10px 0 0;color:#a6aab2;font:400 13px/1.55 system-ui,sans-serif}",
  "#boot .boot-flags{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px}#boot .boot-flags span{padding:5px 7px;border:1px solid #ffffff20;border-radius:3px;color:#b8bbc1;font:700 9px/1.2 ui-monospace,monospace;letter-spacing:.08em}",
  "#boot .boot-progress{padding:15px 0 13px;border-top:1px solid #ffffff20;border-bottom:1px solid #ffffff20}",
  "#boot .boot-progress-head,#boot .boot-progress-foot{display:flex;justify-content:space-between;align-items:center;gap:10px}",
  "#boot .boot-progress-head{color:#f3efe6;font:800 12px/1.2 system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase}",
  "#boot #b-percent{color:#e04a3d;font:900 20px/1 ui-monospace,monospace;font-variant-numeric:tabular-nums}",
  "#boot .b-barbox{height:9px;margin:12px 0 9px;border:1px solid #ffffff18;border-radius:99px;background:#ffffff0c;overflow:hidden;box-shadow:inset 0 1px 3px #000b}",
  "#boot #b-bar{height:100%;min-width:2px;border-radius:99px;background:linear-gradient(90deg,#7e1716,#e04a3d 62%,#ffb19b);box-shadow:0 0 15px #e04a3d8a;transform:scaleX(var(--p));transform-origin:left;transition:transform .22s linear;position:relative;overflow:hidden}",
  "#boot #b-bar:before{content:\"\";position:absolute;inset:0;background:repeating-linear-gradient(135deg,#ffffff24 0 5px,transparent 5px 12px);animation:boot-bar-stripes 1.2s linear infinite}",
  "#boot #b-bar:after{content:\"\";position:absolute;top:0;bottom:0;left:-32%;width:32%;background:linear-gradient(90deg,transparent,#fff9,transparent);animation:boot-bar-sheen 1.6s ease-in-out infinite}",
  "#boot .boot-progress-foot{color:#999fa8;font:600 10px/1.35 ui-monospace,monospace}#boot #b-hint{margin:0;min-height:0;color:#aeb2bb;font:600 10px/1.35 ui-monospace,monospace}",
  "#boot #b-num{white-space:nowrap;color:#d9dce0;font:700 10px/1.2 ui-monospace,monospace;font-variant-numeric:tabular-nums}",
  "#boot .boot-tip{position:relative;margin-top:15px;padding:13px 15px 14px;border:1px solid #ffffff1d;border-left:3px solid #e04a3d;border-radius:6px;background:linear-gradient(110deg,#ffffff09,#ffffff03);min-height:104px;overflow:hidden}",
  "#boot .boot-tip:after{content:\"\";position:absolute;right:-28px;bottom:-54px;width:120px;height:120px;border:1px solid #ffffff12;border-radius:50%;box-shadow:0 0 0 12px #ffffff05,0 0 0 24px #ffffff03;pointer-events:none}",
  "#boot .boot-tip-head{display:flex;justify-content:space-between;gap:12px;color:#e04a3d;font:800 9px/1.2 ui-monospace,monospace;letter-spacing:.2em}",
  "#boot .boot-tip-mark{color:#9298a2}#boot #b-tip-kind{color:#e9b1a8}",
  "#boot .boot-tip h2{margin:8px 0 3px;color:#f3efe6;font:800 16px/1.15 system-ui,sans-serif;letter-spacing:.01em}",
  "#boot .boot-tip p{position:relative;z-index:1;margin:0;max-width:740px;color:#b7bbc3;font:400 12px/1.5 system-ui,sans-serif}",
  "#boot .boot-foot{display:flex;justify-content:space-between;gap:10px;margin-top:13px;color:#737983;font:700 8px/1.3 ui-monospace,monospace;letter-spacing:.12em}",
  "#game-stage #lvl{left:50%!important;bottom:max(18px,calc(env(safe-area-inset-bottom) + 12px))!important;width:min(650px,calc(100% - 28px));min-width:0;padding:0;display:grid;grid-template-columns:158px minmax(0,1fr);gap:0;overflow:hidden;border:1px solid #ffffff30;border-radius:9px;border-left:3px solid #e04a3d;background:#0b0c0ef2;box-shadow:0 16px 48px #000b,0 0 30px #0008;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);opacity:0;transform:translate(-50%,12px);transition:opacity .2s ease,transform .2s ease}",
  "#game-stage #lvl.on{opacity:1;transform:translate(-50%,0)}",
  "#lvl .lvl-art{position:relative;min-height:176px;overflow:hidden;background:#08090b}",
  "#lvl .lvl-art img{display:block;width:100%;height:100%;position:absolute;inset:0;object-fit:cover;filter:brightness(.65) contrast(1.08) saturate(.7)}",
  "#lvl .lvl-art:after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,#09090a1a,#0b0c0eab),linear-gradient(0deg,#0b0c0e99,transparent 70%)}",
  "#lvl .lvl-art-label{position:absolute;z-index:1;left:12px;bottom:11px;color:#f3efe6;font:800 9px/1.2 ui-monospace,monospace;letter-spacing:.17em}",
  "#lvl .lvl-main{min-width:0;padding:14px 16px 13px}",
  "#lvl .lvl-head{display:flex;justify-content:space-between;align-items:center;gap:10px}",
  "#lvl .lvl-head small{color:#e04a3d;font:800 9px/1.2 ui-monospace,monospace;letter-spacing:.18em}",
  "#lvl #lvl-time{color:#f3efe6;font:700 11px/1 ui-monospace,monospace;font-variant-numeric:tabular-nums}",
  "#lvl #lvl-name{display:block;margin:7px 0 3px;color:#fff;font:850 clamp(17px,2.4vw,22px)/1.08 system-ui,sans-serif;letter-spacing:.01em;text-transform:uppercase}",
  "#lvl .lvl-status{color:#9da3ac;font:500 10px/1.4 system-ui,sans-serif}",
  "#lvl .lvl-meter{height:4px;margin:10px 0 9px;overflow:hidden;border-radius:9px;background:#ffffff18}",
  "#lvl .lvl-meter i{display:block;width:38%;height:100%;background:linear-gradient(90deg,#831e1b,#e04a3d,#ffc0a8);border-radius:9px;animation:level-loading-sweep 1.5s ease-in-out infinite}",
  "#lvl .lvl-tip{padding-top:8px;border-top:1px solid #ffffff18}",
  "#lvl .lvl-tip span{color:#e04a3d;font:800 8px/1.2 ui-monospace,monospace;letter-spacing:.18em}",
  "#lvl .lvl-tip p{margin:4px 0 0;color:#bdc1c8;font:400 10px/1.4 system-ui,sans-serif}",
  "@keyframes boot-bar-stripes{to{background-position:24px 0}}@keyframes boot-bar-sheen{0%{left:-32%}65%,100%{left:110%}}@keyframes boot-photo-drift{to{transform:scale(1.055)}}@keyframes level-loading-sweep{0%{transform:translateX(-110%)}100%{transform:translateX(290%)}}",
  "@media(max-width:700px){#game-stage #boot .b-in{padding:13px;border-radius:8px}#boot .boot-hero{grid-template-columns:1fr;gap:13px;padding:14px 0}#boot .boot-art{max-height:190px}#boot .boot-copy h1{font-size:clamp(34px,10vw,48px)}#boot .boot-copy p{font-size:12px}#boot .boot-flags{margin-top:10px}#boot .boot-tip{min-height:0}#boot .boot-foot{font-size:7px}}",
  "@media(max-height:620px) and (min-width:701px){#game-stage #boot{padding:10px}#game-stage #boot .b-in{padding:13px;width:min(920px,100%)}#boot .boot-hero{padding:10px 0;gap:18px}#boot .boot-art{max-height:175px}#boot .boot-tip{min-height:0;margin-top:9px;padding:9px 12px}#boot .boot-progress{padding:10px 0}#boot .boot-foot{margin-top:8px}}",
  "@media(max-width:520px){#game-stage #lvl{grid-template-columns:96px minmax(0,1fr);width:calc(100% - 20px)}#lvl .lvl-art{min-height:158px}#lvl .lvl-main{padding:11px 12px}#lvl .lvl-tip p{font-size:9px}}",
  "@media(prefers-reduced-motion:reduce){#boot .boot-art img,#boot #b-bar:before,#boot #b-bar:after,#lvl .lvl-meter i{animation:none!important}#boot #b-bar{transition:none}}",
  '#game-stage #boot{position:absolute!important;inset:0!important;z-index:500!important;display:block!important;box-sizing:border-box;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#1b232c,#090c10 55%,#020304);color:#e9e6e1;font-family:Oswald,"Arial Narrow",sans-serif;transition:opacity 1.6s ease}',
  '#game-stage #boot.off{opacity:0!important;pointer-events:none}',
  '#game-stage #boot .b-in{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;box-sizing:border-box;width:100%;height:100%;max-height:none;margin:0;padding:60px 4vw calc(5vh + env(safe-area-inset-bottom));border:0;border-radius:0;background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;text-align:center;overflow:hidden}',
  '#boot .bg,#boot .art,#boot .shade,#boot #rain{position:absolute;pointer-events:none}',
  '#boot .bg,#boot .shade{inset:0}',
  '#boot .bg{z-index:0;filter:blur(24px) brightness(.4);transform:scale(1.1);background:url("/max-payne-2-loading-poster.jpg") center/cover no-repeat}',
  '#boot .art{z-index:1;top:0;left:50%;width:min(100vw,133.33vh);aspect-ratio:4/3;transform:translateX(-50%);background:url("/max-payne-2-loading-poster.jpg") center/cover no-repeat;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}',
  '#boot .shade{z-index:2;background:linear-gradient(to top,#050607 0%,#050607ee 22%,#05060788 40%,transparent 62%)}',
  '#boot #rain{z-index:3;inset:0;display:block;width:100%;height:100%;pointer-events:none}',
  '#boot .hud{position:relative;z-index:4;width:min(720px,100%);margin:auto 0 0;text-align:center}',
  '#boot .head{display:flex;justify-content:space-between;align-items:flex-end;gap:14px;margin:0 0 9px;color:#f0ede8;text-shadow:0 2px 8px #000}',
  '#boot .head .boot-label{margin:0;color:#f0ede8;font:700 clamp(24px,6vmin,44px)/1.05 Oswald,"Arial Narrow",sans-serif;letter-spacing:.18em}',
  '#boot #b-percent{flex:0 0 auto;color:#ff2a32;font:700 clamp(30px,8vmin,56px)/1.2 Oswald,"Arial Narrow",sans-serif;font-variant-numeric:tabular-nums}',
  '#boot .track{box-sizing:border-box;width:100%;height:12px;padding:2px;border:1px solid #5a2326;border-radius:0;background:#000;overflow:hidden}',
  '#boot #b-bar{display:block;width:0;transform:none;height:100%;min-width:0;border-radius:0;background:linear-gradient(90deg,#6d060b,#e0151e,#ff4a50);box-shadow:0 0 16px #ff1e28aa;transition:width .22s linear}',
  '#boot .row{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:8px;color:#9aa3a8;font:400 14px/1.4 Oswald,"Arial Narrow",sans-serif;text-align:left;text-shadow:0 2px 8px #000}',
  '#boot #b-stage{color:#aeb6bd}',
  '#boot #b-eta{flex:0 0 auto;color:#fff;font-variant-numeric:tabular-nums;text-align:right}',
  '#boot #b-hint{margin-top:4px;color:#7f8a93;font:400 11px/1.3 Oswald,"Arial Narrow",sans-serif;text-align:right;text-shadow:0 2px 8px #000}',
  '#boot #tip{display:flex;justify-content:center;align-items:flex-start;gap:7px;min-height:3em;margin-top:2vmin;color:#c9ced2;font:400 clamp(14px,3vmin,18px)/1.45 Oswald,"Arial Narrow",sans-serif;text-align:center;text-shadow:0 2px 8px #000;transition:opacity .4s}',
  '#boot #tip:before{content:"💡";flex:0 0 auto}',
  '#boot #b-tip{max-width:680px}',
  '#game-stage #lvl{position:absolute!important;z-index:420!important;left:50%!important;bottom:max(18px,calc(env(safe-area-inset-bottom) + 12px))!important;display:block!important;box-sizing:border-box;width:min(520px,calc(100% - 28px));min-width:0;margin:0;padding:13px 15px 12px;overflow:hidden;border:1px solid rgba(225,231,241,.22);border-left:2px solid #b8444b;border-radius:3px;background:rgba(5,8,14,.9);box-shadow:0 8px 28px rgba(0,0,0,.42);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);opacity:0;transform:translate(-50%,10px);transition:opacity .18s ease,transform .18s ease}',
  '#game-stage #lvl.on{opacity:1;transform:translate(-50%,0)}',
  '#lvl .lvl-main{min-width:0;padding:0!important}',
  '#lvl .lvl-head{display:flex;justify-content:flex-start;align-items:center;gap:10px;margin:0 0 6px}',
  '#lvl .lvl-head small{color:#c65a60;font:700 12px/1.2 Oswald,"Arial Narrow",sans-serif;letter-spacing:.16em}',
  '#lvl #lvl-time,#lvl .lvl-art,#lvl .lvl-tip{display:none!important}',
  '#lvl #lvl-name{display:block;margin:0 0 3px;color:#f2f4f8;font:600 18px/1.2 Oswald,"Arial Narrow",sans-serif;letter-spacing:.05em;text-transform:uppercase}',
  '#lvl .lvl-status{color:#a4adbb;font:400 12px/1.4 Oswald,"Arial Narrow",sans-serif}',
  '#lvl .lvl-meter{height:6px;margin:10px 0 0;padding:1px;border:1px solid #5a2326;border-radius:0;background:#000;overflow:hidden}',
  '#lvl .lvl-meter i{display:block;width:30%;height:100%;border-radius:0;background:linear-gradient(90deg,#6d060b,#e0151e,#ff4a50);animation:level-loading-sweep 1.8s linear infinite}',
  '@keyframes level-loading-sweep{0%{transform:translateX(-110%)}100%{transform:translateX(350%)}}',
  '#mp2-game-controls{position:absolute;z-index:660;top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));display:flex;gap:8px;align-items:center}',
  '#mp2-game-controls button{display:inline-flex;align-items:center;justify-content:center;min-width:0;width:auto;height:36px;padding:6px 12px;border:1px solid #ffffff44;border-radius:4px;background:#0009;color:#fff;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;font:600 14px/1 Oswald,"Arial Narrow",sans-serif;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;touch-action:manipulation}',
  '#mp2-game-controls button:hover,#mp2-game-controls button:focus-visible{border-color:#ff4a50;outline:1px solid #ff4a50;outline-offset:2px}',
  '#mp2-game-controls #mp2-touch-toggle{display:inline-flex!important;opacity:1;cursor:pointer}',
  '#mp2-game-controls #mp2-touch-toggle[aria-pressed=true]{background:#971721;border-color:#ff797e}#mp2-game-controls button{min-height:44px;cursor:pointer;font:700 12px/1 Inter,system-ui,sans-serif;border-radius:8px}#game-stage.in-mission #mp2-scroll-hint,#menupad{display:none!important}#game-stage #touch{z-index:210}#mp2-game-controls{top:max(6px,env(safe-area-inset-top));right:max(8px,env(safe-area-inset-right))}@media(max-width:540px),(pointer:coarse){#mp2-game-controls button{height:46px;padding:0 10px;font-size:12px}}',
  '#mp2-fs-hint{position:absolute;z-index:670;left:50%;top:calc(env(safe-area-inset-top) + 58px);transform:translateX(-50%);max-width:calc(100% - 24px);padding:8px 13px;background:#08090be8;border:1px solid #ffffff35;border-radius:4px;color:#f3efe6;font:500 13px/1.35 Oswald,"Arial Narrow",sans-serif;text-align:center;opacity:0;pointer-events:none;transition:opacity .2s}',
  '#mp2-fs-hint.on{opacity:1}',
  '@media(max-width:600px){#game-stage #boot .b-in{padding:54px 5vw calc(4vh + env(safe-area-inset-bottom))}#boot .art{width:min(100vw,133.33vh)}#boot .head .boot-label{font-size:clamp(22px,7vmin,34px)}#boot #b-percent{font-size:clamp(28px,8vmin,42px)}#boot .row{font-size:12px}#boot #tip{font-size:clamp(13px,3.4vmin,16px);margin-top:2.5vh}#mp2-game-controls button{height:34px;padding:5px 9px;font-size:12px}}',
  '@media(max-height:520px){#game-stage #boot .b-in{padding:48px 4vw 14px}#boot .head{margin-bottom:5px}#boot .head .boot-label{font-size:clamp(22px,6vh,34px)}#boot #b-percent{font-size:clamp(27px,7vh,40px)}#boot #tip{margin-top:8px;min-height:0;font-size:12px}}',
  '@media(prefers-reduced-motion:reduce){#boot{transition:none!important}#boot #rain{display:none!important}#lvl .lvl-meter i{animation:none!important}}'
].join('');


function rewriteEngineFetch(html) {
  const replacement = [
    'const MP_ENGINE_KEY = document.querySelector(\'meta[name="mp2-engine-key"]\')?.content || "";',
    'const MP_ENGINE_CACHE = "mp2-wasm-engine-v1";',
    'async function mpFetch(url, opts) {',
    '  const reqUrl = String(url);',
    '  const rangeHeader = opts?.headers instanceof Headers ? opts.headers.has("Range") : !!(opts?.headers && (opts.headers.Range || opts.headers.range));',
    '  const isEngine = /(?:^|\\/)out\\/maxpayne2\\.wasm(?:[?#]|$)/.test(reqUrl) && !rangeHeader;',
    '  let cache = null, cacheKey = "";',
    '  if (isEngine && MP_ENGINE_KEY && window.caches && typeof caches.open === "function") {',
    '    try {',
    '      cache = await caches.open(MP_ENGINE_CACHE);',
    '      cacheKey = new URL("/__mp2-engine-cache/" + encodeURIComponent(MP_ENGINE_KEY), location.origin).href;',
    '      const cached = await cache.match(cacheKey);',
    '      if (cached) {',
    '        window.MP_ENGINE_CACHE_HIT = true;',
    '        const hint = document.getElementById("b-hint");',
    '        if (hint) hint.textContent = "Restoring the saved engine from this browser";',
    '        return cached;',
    '      }',
    '    } catch (e) { cache = null; cacheKey = ""; }',
    '  }',
    '  for (let i = 0; ; i++) {',
    '    try {',
    '      const r = await fetch(url, opts);',
    '      if (r.ok && r.status === 200 && isEngine && cache && cacheKey) {',
    '        window.MP_ENGINE_CACHE_HIT = false;',
    '        try { cache.put(cacheKey, r.clone()).catch(() => {}); } catch (e) {}',
    '      }',
    '      if (r.ok || i === 3 || (r.status < 500 && r.status !== 408 && r.status !== 429)) return r;',
    '    } catch (e) { if (i === 3) throw e; }',
    '    await mpWait(i);',
    '  }',
    '}'
  ].join("\n");
  let replaced = false;
  const result = html.replace(/async function mpFetch\(url, opts\) \{[\s\S]*?\n\}/, function () {
    replaced = true;
    return replacement;
  });
  if (!replaced) console.error("mpFetch cache rewrite skipped: expected function not found");
  return result;
}

// The page remains readable even if scripts, WebAssembly or the asset host fail.
// Keep the original classic scripts in document order, including their global scope.
function startPlayer() {
  const stage = document.getElementById('game-stage');
  const message = document.getElementById('player-note');
  const play = document.getElementById('player-start');
  const template = document.getElementById('player-template');
  const key = 'mp2.starting';
  if (!window.URLSearchParams || !window.MutationObserver || !window.Promise) return;
  const params = new URLSearchParams(location.search);
  const embedded = stage.hasAttribute('data-embedded');
  const lite = !embedded && params.get('lite') === '1';
  const remember = value => {
    try {
      if (value) sessionStorage.setItem(key, String(Date.now()));
      else sessionStorage.removeItem(key);
    } catch {}
  };
  let interrupted = false;
  try { interrupted = Date.now() - Number(sessionStorage.getItem(key)) < 180000; } catch {}
  const notice = document.getElementById('player-warning');
  const close = document.getElementById('player-dismiss');
  const dismissKey = 'mp2.dismissed';
  const memory = Number(navigator.deviceMemory);
  const threads = Number(navigator.hardwareConcurrency);
  const constrained = (memory > 0 && memory <= 4) || (threads > 0 && threads <= 2);
  const uncertain = !memory && (window.MP_DEVICE !== 'desktop' ||
    /CrOS/i.test(window.navigator.appVersion || '') || window.navigator.userAgentData?.platform === 'Chrome OS');
  const attempt = document.getElementById('player-attempt');
  let dismissed = false;
  try { dismissed = sessionStorage.getItem(dismissKey) === '1'; } catch {}
  const poster = template.content && template.content.querySelector('#boot');
  if (!poster) return;

  const mobile = window.MP_DEVICE === 'phone' || window.MP_DEVICE === 'tablet';
  const portrait = window.matchMedia('(orientation: portrait)');
  let rotationFullscreen = false;
  function releaseRotation() {
    if (!rotationFullscreen) return;
    rotationFullscreen = false;
    try { screen.orientation?.unlock?.(); } catch {}
    if (document.fullscreenElement === stage) document.exitFullscreen().catch(() => {});
  }

  // Only the stage waits for landscape. Keep the player template inert until then.
  function requestStart(automatic) {
    if (!mobile || !portrait.matches) return check(automatic);
    play.hidden = true;
    stage.classList.remove('reading');
    stage.classList.add('waiting-rotation');
    const panel = document.createElement('section');
    panel.id = 'rotate-prompt';
    panel.setAttribute('aria-label', 'Landscape mode');
    panel.innerHTML = `<div class="rotate-art" aria-hidden="true"></div>
      <div class="rotate-info">
        <button type="button" aria-describedby="rotate-tip">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="9" y="5" width="14" height="22" rx="3" transform="rotate(45 16 16)"/>
            <path d="M3 13A13 13 0 0 1 13 3M3 7v6h6M29 19a13 13 0 0 1-10 10m10-4v-6h-6"/>
          </svg>Rotate screen</button>
        <p id="rotate-tip" role="status">Turn your device sideways to start the game.</p>
      </div>`;
    if (!embedded) {
      const link = document.createElement('a');
      link.href = '#mp2-about';
      link.textContent = 'Read the guide below ↓';
      panel.querySelector('.rotate-info').append(link);
    }
    stage.append(panel);
    const button = panel.querySelector('button');
    let fallback;
    function resume() {
      if (portrait.matches || !panel.isConnected) return;
      clearTimeout(fallback);
      window.removeEventListener('resize', resume);
      portrait.removeListener(resume);
      panel.remove();
      stage.classList.remove('waiting-rotation');
      check(automatic);
    }
    function manual() {
      if (!panel.isConnected) return;
      releaseRotation();
      button.disabled = false;
      panel.querySelector('p').textContent = 'Enable auto-rotate or turn off Portrait Lock, then turn your device sideways.';
    }
    button.onclick = async () => {
      if (!portrait.matches) return resume();
      if (!screen.orientation?.lock) return manual();
      button.disabled = true;
      try {
        if (!document.fullscreenElement && stage.requestFullscreen) {
          rotationFullscreen = true;
          await stage.requestFullscreen();
        }
        if (!panel.isConnected) return;
        fallback = setTimeout(manual, 3000);
        await screen.orientation.lock('landscape');
        resume();
      } catch {
        clearTimeout(fallback);
        manual();
      }
    };
    portrait.addListener(resume);
    window.addEventListener('resize', resume);
    resume();
  }

  function showPoster() {
    const cover = poster.cloneNode(true);
    cover.querySelector('#b-stage').textContent = 'Checking browser and graphics…';
    for (const id of ['#b-eta','#b-hint','#tip']) cover.querySelector(id).textContent = '';
    stage.appendChild(cover);
    stage.classList.remove('reading');
    stage.classList.add('checking');
    return cover;
  }

  // The stopped player has no engine or loader running. Draw only the rain.
  function posterRain(cover) {
    const canvas = cover.querySelector('#rain');
    if (!canvas || !window.requestAnimationFrame ||
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const drops = Array.from({length:85}, () => ({
      x:Math.random(), y:Math.random(), speed:.00045 + Math.random() * .0007
    }));
    let frame = 0, last = 0, visible = true;
    function resize() {
      const scale = Math.min(1, 960 / Math.max(stage.clientWidth,stage.clientHeight,1));
      canvas.width = Math.max(1, Math.round(stage.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(stage.clientHeight * scale));
    }
    function draw(now) {
      frame = requestAnimationFrame(draw);
      const elapsed = now - last;
      if (elapsed < 40) return;
      last = now;
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0,0,w,h);
      ctx.strokeStyle = 'rgba(190,205,215,.18)';
      ctx.beginPath();
      for (const drop of drops) {
        drop.y = (drop.y + drop.speed * Math.min(elapsed,80)) % 1;
        const x = w*drop.x, y = h*drop.y;
        ctx.moveTo(x,y);
        ctx.lineTo(x-3,y+18);
      }
      ctx.stroke();
    }
    function sync() {
      if (document.hidden || !visible) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else if (!frame) frame = requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener('resize', resize, {passive:true});
    document.addEventListener('visibilitychange', sync);
    let watcher;
    if (window.IntersectionObserver) {
      watcher = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      watcher.observe(stage);
    }
    sync();
    return () => {
      visible = false;
      watcher?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', sync);
    };
  }

  function pause(reason, canTry = false) {
    const cover = document.getElementById('boot') || showPoster();
    cover.dispatchEvent(new Event('mp2-stop-loading'));
    stage.classList.remove('checking');
    stage.classList.add('paused');
    cover.querySelector('.boot-label').textContent = 'PAUSED';
    cover.querySelector('#b-stage').textContent = 'Download stopped';
    const track = cover.querySelector('.track');
    track.setAttribute('aria-valuetext', 'Paused');
    track.setAttribute('aria-label', 'Game download paused');
    cover.querySelector('#b-bar').style.width = cover.querySelector('#b-percent').textContent;
    for (const id of ['#b-eta','#b-hint','#tip']) cover.querySelector(id).textContent = '';
    document.getElementById('player-reason').textContent = reason;
    const help = document.createElement('a');
    const guide = document.getElementById('download-help');
    help.style.cssText = 'color:#ff998c;pointer-events:auto;display:inline-block;padding:6px 0';
    if (embedded) {
      help.href = window.top === window ? '/guide/#fix' : '/embed';
      help.target = '_blank';
      help.rel = 'noopener';
      help.textContent = window.top === window ? 'Loading help ↗' : 'Open game in new tab ↗';
    } else if (guide) {
      help.href = '#download-help';
      help.textContent = 'Why did loading stop? ↓';
      help.onclick = () => { guide.open = true; };
      guide.open = true;
    }
    cover.querySelector('#b-eta').append(help);
    attempt.hidden = !canTry;
    notice.hidden = dismissed && !canTry;
    releaseRotation();
    const stopRain = posterRain(cover);
    if (canTry) {
      attempt.addEventListener('click', () => {
        attempt.hidden = true;
        notice.hidden = true;
        dismissed = false;
        stopRain?.();
        cover.remove();
        stage.classList.remove('paused');
        requestStart(false);
      }, {once:true});
    }
  }

  function dismiss() {
    if (notice.hidden) return;
    notice.hidden = true;
    try { sessionStorage.setItem(dismissKey, '1'); } catch {}
    stage.setAttribute('tabindex','-1');
    stage.focus({preventScroll:true});
  }
  close.addEventListener('click', dismiss);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !notice.hidden) dismiss();
  });

  // Probe an independent, tiny canvas. Never bind or change the game canvas.
  async function graphics() {
    let forceGL = params.get('gl') === 'webgl2';
    try { forceGL = forceGL || sessionStorage.getItem('mp.forceWebGL2') === '1'; } catch {}
    let timeout;
    try {
      if (!forceGL && navigator.gpu && navigator.gpu.requestAdapter) {
        const adapter = await Promise.race([
          navigator.gpu.requestAdapter({featureLevel:'compatibility'}),
          new Promise(resolve => { timeout = setTimeout(() => resolve(null), 2500); })
        ]);
        if (adapter && !adapter.isFallbackAdapter && !(adapter.info && adapter.info.isFallbackAdapter)) return true;
      }
    } catch {} finally { clearTimeout(timeout); }
    let gl;
    try {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 2;
      gl = canvas.getContext('webgl2', {failIfMajorPerformanceCaveat:true, antialias:false});
      return !!gl && !gl.isContextLost() && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 2048;
    } catch { return false; }
    finally {
      try { if (gl) gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch {}
    }
  }
  let started = false, settled = false, observer, timer;
  function finish(failed, reason) {
    if (settled) return;
    settled = true;
    clearTimeout(timer);
    if (observer) observer.disconnect();
    document.getElementById('player-exit').hidden = true;
    window.removeEventListener('error', scriptError);
    remember(false);
    if (!failed) return;
    if (document.fullscreenElement === stage) document.exitFullscreen().catch(() => {});
    pause(reason || 'The game could not start. Check your connection or try another browser.');
  }
  function scriptError(event) {
    if (event.filename && event.filename.startsWith(location.origin + '/')) finish(true);
  }
  async function start() {
    if (started) return;
    started = true;
    remember(true);
    play.hidden = true;
    try {
      const fragment = template.content.cloneNode(true);
      const scripts = Array.from(fragment.querySelectorAll('script'));
      for (const node of scripts) node.remove();
      stage.appendChild(fragment);
      stage.classList.remove('reading');
      const boot = document.getElementById('boot');
      const log = document.getElementById('log');
      observer = new MutationObserver(records => {
        for (const record of records) {
          for (const node of record.addedNodes) {
            if (/^STOP/.test(node.textContent) || (window.gateStop && window.gateStop.test(node.textContent))) {
              const reason = /out of memory|memory (allocation|refused)|allocate memory/i.test(node.textContent)
                ? 'The browser could not reserve enough memory for the game.'
                : /no adapter|WebGL 2 unavailable|WebGPU unavailable/i.test(node.textContent)
                  ? 'The browser could not start the graphics device.' : '';
              finish(true, reason);
              return;
            }
          }
        }
        if (boot.classList.contains('off')) finish(false);
      });
      observer.observe(log, {childList:true});
      observer.observe(boot, {attributes:true,attributeFilter:['class']});
      window.addEventListener('error', scriptError);
      // Let slow connections finish. Offer a way out without cancelling a working load.
      timer = setTimeout(() => { document.getElementById('player-exit').hidden = false; }, 45000);
      const font = document.createElement('link');
      font.rel = 'stylesheet';
      font.href = 'https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&display=swap';
      document.head.appendChild(font);
      for (const node of scripts) {
        if (!node.hasAttribute('src')) continue;
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'script';
        link.href = node.getAttribute('src');
        document.head.appendChild(link);
      }
      for (const node of scripts) {
        if (settled) break;
        const script = document.createElement('script');
        if (node.hasAttribute('src')) {
          await new Promise((resolve,reject) => {
            script.onload = resolve;
            script.onerror = reject;
            script.src = node.getAttribute('src');
            document.body.appendChild(script);
          });
        } else {
          script.textContent = node.textContent;
          document.body.appendChild(script);
        }
      }
    } catch { finish(true); }
  }
  async function check(automatic) {
    play.hidden = true;
    const cover = showPoster();
    if (!window.crossOriginIsolated || !window.SharedArrayBuffer || !window.Atomics ||
        !window.WebAssembly || !window.Worker || !window.fetch) {
      pause(embedded && window.top !== window && !window.crossOriginIsolated ? 'This page can’t run the game inside a frame. Open the player in a new tab.' : 'This browser cannot run the game’s WebAssembly threads.');
      return;
    }
    if (automatic && interrupted) {
      pause('The last game launch was interrupted. Automatic loading is paused.');
      return;
    }
    if (automatic && constrained) {
      pause('This device may not have enough memory or processing power to run the game.');
      return;
    }
    if (automatic && navigator.connection && navigator.connection.saveData) {
      pause('Data Saver is on. Game downloads are paused.');
      return;
    }
    if (automatic && uncertain) {
      pause('This browser doesn’t report memory. Check graphics and start the download if supported?', true);
      return;
    }
    const capable = await graphics();
    if (mobile && portrait.matches) {
      cover.remove();
      stage.classList.remove('checking');
      releaseRotation();
      return requestStart(automatic);
    }
    if (!capable) {
      pause('No usable WebGPU or accelerated WebGL 2 graphics detected.');
      return;
    }
    cover.remove();
    stage.classList.remove('checking');
    start();
  }
  if (lite) {
    play.hidden = false;
    play.addEventListener('click', () => requestStart(false), {once:true});
    message.textContent = 'Browse the guide now. Game files will load only when you choose Play.';
  } else {
    requestStart(true);
  }
}

const PLAYER_CARD = `<div id="player-card">
  <strong>Max Payne 2</strong>
  <p id="player-note" role="status">You can read the guide below without the game. Enable JavaScript to play.</p>
  <button type="button" hidden id="player-start">Play Max Payne 2</button>
  <a href="#mp2-about">Read the guide ↓</a> <a href="/guide/#fix">Loading help</a>
</div>
<div id="player-warning" hidden>
  <div role="alert"><strong>Game loading paused</strong><span id="player-reason"></span><button type="button" id="player-attempt" hidden>Check &amp; play</button></div>
  <button type="button" id="player-dismiss" aria-label="Dismiss warning">×</button>
</div><a id="player-exit" href="/?lite=1" hidden>Continue without the game</a>`;

const PLAYER_CSS = `
#game-stage.waiting-rotation:not(:fullscreen){min-height:0;height:auto;touch-action:pan-y;background:#08090b}
#rotate-prompt{display:flex;flex-direction:column;align-items:center;background:#08090b;color:#fff;text-align:center;font:15px/1.45 Inter,system-ui,sans-serif}
#rotate-prompt .rotate-art{width:100%;aspect-ratio:4/3;max-height:62vh;max-height:62svh;background:url("/max-payne-2-loading-poster.jpg") center/contain no-repeat;position:relative}
#rotate-prompt .rotate-art:after{content:"";position:absolute;inset:75% 0 0;background:linear-gradient(transparent,#08090b)}
#rotate-prompt .rotate-info{position:relative;padding:0 18px 16px;margin-top:-4px}
#rotate-prompt button{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:52px;padding:10px 24px;border:1px solid #ff6368;border-radius:9px;background:#b6101a;color:white;box-shadow:0 4px 20px #d00a152b;cursor:pointer;font:700 17px/1.3 Inter,system-ui,sans-serif}
#rotate-prompt button:focus-visible{outline:3px solid white;outline-offset:3px}
#rotate-prompt button svg{width:28px;height:28px}
#rotate-prompt p{max-width:38ch;margin:12px auto 2px;color:#e3e3e8}
#rotate-prompt a{display:inline-block;line-height:42px;color:#ff998c;text-underline-offset:4px}
@media(prefers-reduced-motion:no-preference){#rotate-prompt svg{animation:turn-device 2.6s ease-in-out 3}}
@keyframes turn-device{0%,100%{transform:rotate(-40deg)}45%,65%{transform:rotate(40deg)}}
#game-stage[data-embedded].waiting-rotation .rotate-art{max-height:calc(100dvh - 154px)}
html:is([data-device="phone"],[data-device="tablet"]) #game-stage #boot .art{width:100%;height:100%;inset:0;transform:none;aspect-ratio:auto;background-size:contain;background-position:center top;-webkit-mask-image:none;mask-image:none}
html:is([data-device="phone"],[data-device="tablet"]) #game-stage #boot .bg{display:none}
html:is([data-device="phone"],[data-device="tablet"]) #game-stage.paused #player-warning{top:max(10px,env(safe-area-inset-top));transform:translateX(-50%)}
@media(orientation:portrait){
 html:is([data-device="phone"],[data-device="tablet"]) #game-stage.paused:not([data-embedded]){height:calc(75vw + 142px);min-height:0;max-height:100dvh}
 html:is([data-device="phone"],[data-device="tablet"]) #game-stage.paused #boot .shade{background:linear-gradient(transparent 48%,#08090b 84%)}
}
#game-stage[hidden],#player-warning[hidden]{display:none!important}
#game-stage.paused > :not(#boot):not(#player-warning){display:none!important}
#game-stage.paused #boot{opacity:1!important;display:block!important;transition:none!important}
#game-stage.paused #boot *,#game-stage.paused #boot *::before,#game-stage.paused #boot *::after{animation-play-state:paused!important;transition:none!important}
#game-stage:is(.checking,.paused) #boot .bg{filter:none;transform:none;opacity:.32}
#game-stage.checking #boot #rain,#game-stage:is(.checking,.paused) #tip{display:none!important}
#game-stage.paused #boot #rain{display:block!important}
#game-stage.paused #boot .track{border-color:#863039;background:repeating-linear-gradient(125deg,#130d10 0 7px,#552128 7px 10px)}
#game-stage.paused #boot .boot-label::before{content:'';display:inline-block;width:.33em;height:.67em;border-inline:.14em solid #ff3841;margin-right:.4em;vertical-align:baseline}
#game-stage.paused #boot #b-stage{color:#ff989c}
#game-stage.paused #boot .row{flex-wrap:wrap;gap:3px 14px}
#game-stage.paused #boot .head{flex-wrap:wrap}
#game-stage.paused #boot .boot-label{letter-spacing:.08em}
#game-stage.paused #boot .boot-label::after{animation:none}
#player-warning{position:absolute;z-index:2147483647;top:38%;left:50%;transform:translate(-50%,-50%);display:flex;align-items:flex-start;box-sizing:border-box;width:min(390px,92%);border:1px solid #ffffff40;border-left:3px solid #f1343c;border-radius:7px;background:#101114f7;color:white;box-shadow:0 8px 30px #0008;font:14px/1.45 system-ui,sans-serif;touch-action:manipulation}
#player-warning [role=alert]{flex:1;padding:14px 0 15px 16px}
#player-reason{display:block;margin-top:4px;color:#d1d3d8}
#player-dismiss{flex:none;width:46px;height:46px;font:26px/1 system-ui;color:white;cursor:pointer;border:0;background:transparent;border-radius:6px}
#player-attempt[hidden]{display:none!important}
#player-attempt{margin-top:9px;min-height:44px;border:1px solid #ff7367;background:#a61420;color:#fff;border-radius:5px;font:700 15px system-ui;padding:8px 14px;cursor:pointer}
#player-attempt:focus-visible,#player-dismiss:focus-visible{outline:2px solid #ff746e}
@media(max-height:450px){#player-warning{top:26%}}

#game-stage.reading{height:auto!important;min-height:0;background:#0d0e10;color:#fff}
#game-stage.reading > :not(#player-card),#game-stage:not(.reading) #player-card{display:none!important}
#player-card{padding:clamp(24px,6vw,70px) 6vw;background:linear-gradient(105deg,#090a0c 40%,#321116);font:16px/1.55 system-ui,sans-serif}
#player-card strong{font-size:clamp(25px,5vw,44px);letter-spacing:-.04em}
#player-card p{max-width:48ch;color:#d1d1d6}
#player-card a,#player-exit{color:#ffa39c;margin-right:20px;line-height:2.6;text-underline-offset:4px}
#player-start{border:0;border-radius:5px;background:#bc2028;color:white;font:700 16px system-ui;padding:14px 20px;cursor:pointer;margin:0 18px 8px 0}
#player-exit{position:absolute;top:64px;left:12px;padding:0 12px;background:black;z-index:2147483646;font:15px/3 system-ui}
`;

function rewriteHome(html, map, embedded = false) {
  if (embedded) {
    html = html.replace(/<title>[\s\S]*?<link rel="apple-touch-icon"/, `<title>Max Payne 2 Player | MaxPayne2.net</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/favicon.ico">
<base href="/">
<style>html,body{overflow:hidden}body #game-stage{min-height:0!important}#game-stage #mp2-scroll-hint{display:none!important}</style>
<link rel="apple-touch-icon"`);
  }
  // Isolation is provided by this Worker. Do not run the static host reload loop.
  html = html.replace(/<script>\s*\/\/ Static-host COOP[\s\S]*?<\/script>/, '');
  html = rewriteEngineFetch(html);
  html = html.replace(/<section id="about" class="sr"[\s\S]*?<\/section>/i, "");
  html = html.replace(/<div id="boot"[\s\S]*?<\/div><\/div>\s*<div id="lvl"[\s\S]*?<\/div>/i, `<div id="boot" role="status" aria-live="polite"><div class="b-in">
<div class="bg" aria-hidden="true"></div><div class="art" aria-hidden="true"></div><div class="shade" aria-hidden="true"></div><canvas id="rain" aria-hidden="true"></canvas>
<div class="hud">
<div class="head"><div class="boot-label">LOADING...</div><div id="b-percent">0%</div></div>
<div class="track" role="progressbar" aria-label="Game loading" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div id="b-bar"></div></div>
<div class="row"><span id="b-stage">Preparing game files...</span><span id="b-eta">Calculating time...</span></div>
<div id="b-hint">Starting browser game...</div>
<div id="tip"><span id="b-tip">Shootdodge through doorways to get the first shot on waiting enemies.</span></div>
</div></div></div>
<div id="lvl" role="status" aria-live="polite"><div class="lvl-main">
<div class="lvl-head"><small>LOADING MISSION</small></div>
<b id="lvl-name">Preparing mission</b>
<div class="lvl-status" id="lvl-status">Preparing level data and resources</div>
<div class="lvl-meter"><i></i></div>
</div></div>`);
  html = html.replace(/<body>/i, '<body><main id="game-stage" aria-label="Max Payne 2 game">');
  html = html.replace(/\s*\/\/ Desktop: a click on the game takes the whole screen;[\s\S]*?\n\s*\}\);\n/, "\n");
  const engineKey = (map && map.engineWasm ? map.engineWasm : "").replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const head = '<meta name="mp2-engine-key" content="' + engineKey + '">' +
    '<style id="mp2-site-shell-css">' + HOME_CSS + PLAYER_CSS + '</style>';
  const storage = '<script>(function(){try{var pref;try{pref=localStorage.getItem("mp2-touch-controls");}catch(e){}window.MP_TOUCH_DISABLED=pref?pref==="off":window.MP_DEVICE==="desktop"&&!new URLSearchParams(location.search).has("touch");}catch(e){window.MP_TOUCH_DISABLED=true;}try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});}catch(e){}})();</script>';
  html = html.replace("</head>", head + "</head>");
  const controls = [
    '<div id="mp2-game-controls" aria-label="Game display controls">',
    '<button id="mp2-fullscreen" type="button" aria-label="Enter fullscreen" title="Fullscreen">⛶ FULL SCREEN</button>',
    '<button id="mp2-touch-toggle" type="button" aria-label="Touch controls" title="Show touch controls during missions" aria-pressed="false">TOUCH OFF</button>',
    '</div><div id="mp2-fs-hint" role="status" aria-live="polite"></div>',
    '<div id="mp2-scroll-hint" aria-label="Swipe up here to scroll to the About section"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6"/></svg><span>SWIPE UP FOR INFO</span></div>',
    '<script>(function(){var stage=document.getElementById("game-stage"),fs=document.getElementById("mp2-fullscreen"),hint=document.getElementById("mp2-fs-hint");if(!stage||!fs)return;',
    'function showHint(text){if(!hint)return;hint.textContent=text;hint.classList.add("on");clearTimeout(showHint.t);showHint.t=setTimeout(function(){hint.classList.remove("on");},5200);}',
    'var toggle=document.getElementById("mp2-touch-toggle");function paintTouch(){toggle.setAttribute("aria-pressed",String(!window.MP_TOUCH_DISABLED));toggle.textContent=window.MP_TOUCH_DISABLED?"TOUCH OFF":"TOUCH ON";}paintTouch();',
    'toggle.addEventListener("click",function(){var on=!!window.MP_TOUCH_DISABLED;window.MP_TOUCH_DISABLED=!on;try{localStorage.setItem("mp2-touch-controls",on?"on":"off");}catch(e){}window.MPTouchControls?.setEnabled(on);paintTouch();if(stage.classList.contains("in-mission"))document.getElementById("screen")?.focus({preventScroll:true});if(on&&!stage.classList.contains("in-mission"))showHint("Touch controls will appear when you enter a mission.");});',
    'var keyboardLocked=false,lastEsc=0;function isStageFullscreen(){return document.fullscreenElement===stage||document.webkitFullscreenElement===stage;}function unlockKeyboard(){try{if(navigator.keyboard&&navigator.keyboard.unlock)navigator.keyboard.unlock();}catch(e){}keyboardLocked=false;}',
    'async function enterFs(){try{if(isStageFullscreen())return;var request=stage.requestFullscreen||stage.webkitRequestFullscreen;if(!request)throw new Error("Fullscreen unavailable");await request.call(stage,{navigationUI:"hide"});try{if(navigator.keyboard&&navigator.keyboard.lock){await navigator.keyboard.lock(["Escape"]);keyboardLocked=true;}}catch(e){keyboardLocked=false;}showHint(keyboardLocked?"ESC once: Game Menu · ESC twice: Exit Fullscreen":"Use the fullscreen button to exit fullscreen.");}catch(e){showHint("Fullscreen is not available in this browser.");}}',
    'function exitFs(){unlockKeyboard();var leave=document.exitFullscreen||document.webkitExitFullscreen;if(leave)Promise.resolve(leave.call(document)).catch(function(){});}',
    'fs.addEventListener("click",function(){if(isStageFullscreen())exitFs();else enterFs();});',
    'function paintFs(){var on=isStageFullscreen();fs.textContent=on?"✕ EXIT FULL SCREEN":"⛶ FULL SCREEN";fs.setAttribute("aria-label",on?"Exit fullscreen":"Enter fullscreen");fs.title=on?"Exit fullscreen":"Fullscreen";if(!on)unlockKeyboard();}',
    'document.addEventListener("fullscreenchange",paintFs);document.addEventListener("webkitfullscreenchange",paintFs);paintFs();document.addEventListener("keydown",function(e){if(e.code!=="Escape"||!keyboardLocked||!isStageFullscreen())return;var now=performance.now();if(now-lastEsc<650){e.preventDefault();e.stopImmediatePropagation();lastEsc=0;exitFs();}else lastEsc=now;},true);',
    'var ids=new Set(["touch","fsguide","hint","hintmk","mpff","mp2-badge","mp2-drawer","coi"]);var obs=new MutationObserver(function(records){for(var r of records)for(var n of r.addedNodes){if(n.nodeType===1&&ids.has(n.id)&&n.parentNode!==stage)stage.appendChild(n);}});obs.observe(document.body,{childList:true});',
    '})();</script>'
  ].join("");
  const bodyStart = html.indexOf('<body>');
  const stageStart = html.indexOf('>', html.indexOf('<main id="game-stage"', bodyStart)) + 1;
  const end = html.lastIndexOf('</body>');
  if (bodyStart < 0 || stageStart <= bodyStart || end <= stageStart) throw new Error('Invalid player shell');
  const toolbar = embedded ? controls.replace(/<div id="mp2-scroll-hint".*?<\/div>/, '') : controls;
  const player = html.slice(stageStart, end).replace('</pre>', () => '</pre>' + toolbar);
  const card = embedded ? PLAYER_CARD
    .replace('You can read the guide below without the game. Enable JavaScript to play.', 'Enable JavaScript to play.')
    .replace(/<a href="#mp2-about">.*<\/a>/, '<a href="/embed" target="_blank" rel="noopener">Open player ↗</a>')
    .replace('href="/?lite=1" hidden>Continue without the game', 'href="/embed" target="_blank" rel="noopener" hidden>Open player ↗') : PLAYER_CARD;
  html = html.slice(0, bodyStart) + '<body><main id="game-stage" class="reading" aria-label="Max Payne 2 game"' + (embedded ? ' data-embedded' : '') + '>' +
    card + (embedded ? '</main>' : belowGame) + '<template id="player-template">' + storage + player +
    '</template><script>(' + startPlayer.toString() + ')();</script>' + html.slice(end);
  return html;
}

async function rewriteAssetText(response, transform) {
  if (!response.ok) return response;
  const source = await response.text();
  const output = transform(source);
  const headers = new Headers(response.headers);
  for (const h of ["content-length", "content-encoding", "etag", "last-modified"]) headers.delete(h);
  headers.set("Content-Type", "application/javascript; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  return new Response(output, { status: response.status, headers });
}

function rewriteInput(source) {
  return source.replace(
    "canvas.addEventListener('wheel', e => { Atomics.add(H(), base + 4, e.deltaY < 0 ? 120 : -120); e.preventDefault(); }, { passive: false });",
    "canvas.addEventListener('wheel', e => { if (document.pointerLockElement !== canvas && !e.shiftKey) return; Atomics.add(H(), base + 4, e.deltaY < 0 ? 120 : -120); e.preventDefault(); }, { passive: false });"
  );
}


export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === "www.maxpayne2.net" ||
        (url.hostname === "maxpayne2.net" && url.protocol === "http:")) {
      url.protocol = "https:";
      url.host = "maxpayne2.net";
      return Response.redirect(url.href, 301);
    }
    const path = url.pathname;

    const pathKey = path.length > 1 ? path.replace(/\/+$/, "") : path;

    // The page is cross-origin isolated (COEP=require-corp). Proxy the poster
    // through this origin so the browser can render it as a CSS background.
    if (path === "/max-payne-2-loading-poster.jpg" && (request.method === "GET" || request.method === "HEAD")) {
      try {
        const cache = caches.default;
        const cacheKey = new Request(new URL("/max-payne-2-loading-poster.jpg", url.origin).toString(), { method: "GET" });
        const cached = await cache.match(cacheKey);
        if (cached) {
          return isolated(request.method === "HEAD"
            ? new Response(null, { status: cached.status, headers: cached.headers })
            : cached);
        }

        const upstream = await fetch("https://preview.redd.it/happy-20th-birthday-to-max-payne-2-the-fall-of-max-payne-2-v0-iyoes4wtx6ub1.jpg?width=640&crop=smart&auto=webp&s=04ef9b6119525ff78191e0d61caefcddace57b0b", {
          method: "GET",
          headers: {
            "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
            "User-Agent": "Mozilla/5.0 (compatible; MaxPayne2Browser/1.0)"
          },
          redirect: "follow"
        });
        if (!upstream.ok) {
          return isolated(new Response("Loading poster upstream returned HTTP " + upstream.status, {
            status: 502,
            headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
          }), true);
        }

        const contentType = (upstream.headers.get("content-type") || "image/jpeg").split(";")[0].trim().toLowerCase();
        if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(contentType)) {
          return isolated(new Response("Loading poster source did not return an image (" + contentType + ")", {
            status: 502,
            headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
          }), true);
        }

        const headers = new Headers({
          "Content-Type": contentType,
          "Cache-Control": "public, max-age=86400, s-maxage=604800",
          "Cross-Origin-Resource-Policy": "same-origin",
          "X-Content-Type-Options": "nosniff"
        });
        const imageResponse = new Response(upstream.body, { status: 200, headers });
        ctx.waitUntil(cache.put(cacheKey, imageResponse.clone()));
        return isolated(request.method === "HEAD" ? new Response(null, { status: 200, headers }) : imageResponse);
      } catch (error) {
        console.error(JSON.stringify({
          event: "loading_poster_proxy_error",
          error: error instanceof Error ? error.message : String(error)
        }));
        return isolated(new Response("Loading poster is temporarily unavailable", {
          status: 502,
          headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
        }), true);
      }
    }
    if (path === '/index.html' || path === '/embed.html' || path === '/embed/') {
      return Response.redirect(new URL((path === '/index.html' ? '/' : '/embed') + url.search, url), 301);
    }
    const embedded = path === '/embed';
    if ((path === "/" || embedded) && (request.method === "GET" || request.method === "HEAD")) {
      try {
        const [asset, map] = await Promise.all([
          env.ASSETS.fetch(new Request(new URL("/", url))),
          // Never wait for an upstream game server before serving the site.
          caches.default.match(MAP_CACHE_KEY).then(hit => hit ? hit.json() : null).catch(() => null)
        ]);
        if (asset.ok) {
          const html = rewriteHome(await asset.text(), map, embedded);
          const result = isolated(pageResponse(asset, request.method === 'HEAD' ? null : html, 200), true);
          if (embedded) {
            result.headers.set('Cross-Origin-Resource-Policy','cross-origin');
            result.headers.set('X-Robots-Tag','noindex');
            result.headers.delete('X-Frame-Options');
          }
          return result;
        }
        return isolated(asset);
      } catch (error) {
        console.error(JSON.stringify({ event: "home_page_rewrite_error", error: String(error) }));
        return isolated(new Response("Website page is temporarily unavailable", { status: 503 }));
      }
    }

    if (request.method === "GET" || request.method === "HEAD") {
      const response = editorialResponse(url);
      if (response) return isolated(request.method === "HEAD"
        ? new Response(null, { headers: response.headers, status: response.status })
        : response, true);
    }

    if (request.method === "GET" && path === "/input.js") {
      try { return isolated(await rewriteAssetText(await env.ASSETS.fetch(request), rewriteInput), true); }
      catch (error) { console.error(JSON.stringify({ event: "input_asset_rewrite_error", error: String(error) })); }
    }

    // Serve the corrected byte-accurate loader before static assets.
    if (path === "/loading.js" && (request.method === "GET" || request.method === "HEAD")) {
      return isolated(new Response(request.method === "HEAD" ? null : LOADING_JS_OVERRIDE, {
        headers: {
          "Content-Type": "application/javascript; charset=utf-8",
          "Cache-Control": "no-store"
        }
      }), true);
    }
    // The source tree's tools/ghost/exits.json is the same route map used by
    // web/serve.py at /route.json. Keep the fast-forward HUD available without
    // requiring a separate static upload.
    if (path === "/route.json" && request.method === "GET") {
      return isolated(Response.json(ROUTE_DATA, {
        headers: { "Cache-Control": "public, max-age=3600" }
      }));
    }

    // These endpoints are diagnostic/ledger sinks in the local Python server.
    // The public serverless build has no persistent log store, so acknowledge
    // writes cleanly rather than returning misleading 404s.
    if ((path === "/log" || path === "/progress") && request.method === "POST") {
      return isolated(new Response(null, { status: 204 }));
    }

    if (path === "/__mp2-proxy-check") {
      try {
        return isolated(Response.json(await checkUpstream(gameOrigin(env))), true);
      } catch (error) {
        return isolated(Response.json({
          ok: false,
          error: error instanceof Error ? error.message : String(error)
        }, { status: 502 }), true);
      }
    }

    // This Worker is configured with assets.run_worker_first = true.
    // Keep normal site files on the attached static-asset bundle; only game data
    // paths are proxied to the upstream game host.
    if (!isProxyPath(path)) {
      try {
        const asset = await env.ASSETS.fetch(request);
        if (asset.status === 404 && request.method === "GET" && (request.headers.get("accept") || "").includes("text/html")) {
          return isolated(notFoundPage(), true);
        }
        return isolated(asset);
      } catch (error) {
        console.error(JSON.stringify({ event: "static_asset_error", path, error: String(error) }));
        return isolated(new Response("Website asset binding is unavailable", { status: 500 }));
      }
    }

    try {
      const ORIGIN = gameOrigin(env);
      const map = await getAssetMap(ORIGIN);
      const targetPath = upstreamPath(path, map);
      const target = new URL(targetPath + url.search, ORIGIN);
      const headers = new Headers(request.headers);
      headers.delete("host");
      headers.delete("cookie");
      headers.delete("origin");
      headers.delete("referer");
      headers.set("User-Agent", "MP2-Cloudflare-Asset-Proxy/1.0");

      const upstreamRequest = new Request(target.toString(), {
        method: request.method,
        headers,
        redirect: "follow"
      });
      const upstream = await fetch(upstreamRequest);
      console.log(JSON.stringify({
        event: "asset_proxy",
        path,
        upstreamPath: targetPath,
        status: upstream.status,
        range: request.headers.get("range") || null
      }));
      return isolated(upstream, targetPath !== path);
    } catch (error) {
      console.error(JSON.stringify({
        event: "asset_proxy_error",
        path,
        error: error instanceof Error ? error.message : String(error)
      }));
      return isolated(Response.json({
        error: "Upstream game asset request failed",
        path,
        message: error instanceof Error ? error.message : String(error)
      }, { status: 502 }));
    }
  }
};
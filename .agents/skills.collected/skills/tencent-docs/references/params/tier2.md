# tier-2 参数摘要（实测 schema）

这 144 条来自四个引擎端点的匿名 `tools/list`（2026-11-30 实测）。下表只摘「必填参数」与「字段总数」。

> 摘要不是调用契约：端点未接入时无法验证参数语义，别照着猜值。

| 工具 | 端点 | 必填参数 | 字段数 |
|---|---|---|---|
| `apply_named_style` | doc | — | 8 |
| `batch_write` | doc | `blocks` | 5 |
| `clear_format` | doc | — | 5 |
| `copy_content_from` | doc | `source_range`, `target_index` | 10 |
| `copy_format_from` | doc | — | 19 |
| `create_doc_with_html` | doc | `base64_html_text` | 7 |
| `delete_comment` | doc | — | 4 |
| `delete_footnote` | doc | — | 7 |
| `delete_math` | doc | `paragraph_id`, `math_index` | 6 |
| `delete_paragraph` | doc | — | 6 |
| `delete_section_break` | doc | — | 6 |
| `delete_shapes` | doc | `drawing_ids` | 4 |
| `delete_table_column` | doc | — | 6 |
| `delete_table_row` | doc | — | 6 |
| `find_and_set` | doc | — | 11 |
| `get_named_styles` | doc | — | 3 |
| `get_section_property` | doc | — | 5 |
| `get_shape_info` | doc | — | 4 |
| `get_word_art_info` | doc | `idx` | 4 |
| `insert_math` | doc | `idx`, `latex` | 6 |
| `insert_section_break` | doc | — | 6 |
| `insert_shape` | doc | `idx` | 17 |
| `insert_toc` | doc | — | 8 |
| `insert_word_art` | doc | `idx`, `style` | 8 |
| `list_sections` | doc | — | 3 |
| `list_text_boxes_shapes` | doc | — | 3 |
| `merge_table_cells` | doc | — | 9 |
| `modify_section` | doc | — | 21 |
| `move_content` | doc | `source_range`, `target_index` | 5 |
| `overwrite_doc_with_html` | doc | `base64_html_text` | 9 |
| `register_named_styles` | doc | `styles` | 4 |
| `set_block_quote` | doc | `paragraph_ids`, `enable` | 5 |
| `set_document_style` | doc | — | 16 |
| `set_highlight_block` | doc | `paragraph_ids` | 6 |
| `set_table_cells` | doc | `cells` | 6 |
| `unmerge_table_cells` | doc | — | 9 |
| `update_image` | doc | `image_id` | 24 |
| `update_math` | doc | `paragraph_id`, `math_index`, `latex` | 8 |
| `update_named_style` | doc | — | 6 |
| `update_shape` | doc | `drawing_id` | 14 |
| `form_attachment_summary` | form | — | 3 |
| `form_create_by_template` | form | `template_id` | 2 |
| `form_create_checkin` | form | `title` | 4 |
| `form_create_file_collection` | form | `title` | 4 |
| `form_create_following` | form | `title` | 3 |
| `form_create_normal` | form | `title` | 4 |
| `form_create_questionnaire` | form | `title` | 4 |
| `form_create_roster` | form | `roster_type`, `title`, `members` | 4 |
| `form_create_vote` | form | `title` | 4 |
| `form_get_checkin_config` | form | — | 1 |
| `form_get_collection_pause` | form | `file_id` | 1 |
| `form_get_collection_time` | form | `file_id` | 1 |
| `form_get_context` | form | — | 2 |
| `form_get_cross_analysis` | form | — | 4 |
| `form_get_following_config` | form | — | 1 |
| `form_get_periodic_config` | form | — | 1 |
| `form_get_question_stats` | form | — | 5 |
| `form_get_result_overview` | form | — | 3 |
| `form_get_roster_config` | form | `file_id` | 1 |
| `form_get_submission_notify_config` | form | `file_id` | 1 |
| `form_get_template` | form | `template_id` | 1 |
| `form_query_records` | form | — | 5 |
| `form_submission_checklist` | form | `scope`, `page_size` | 5 |
| `form_update_checkin_config` | form | — | 3 |
| `form_update_collection_pause` | form | `file_id`, `action` | 2 |
| `form_update_collection_time` | form | `file_id`, `start_time_unix_seconds`, `end_time_unix_seconds` | 3 |
| `form_update_content` | form | `base_version` | 5 |
| `form_update_following_config` | form | `base_version`, `config` | 3 |
| `form_update_periodic_config` | form | — | 2 |
| `form_update_roster_config` | form | `file_id`, `roster_version`, `selection`, `action` | 4 |
| `form_update_submission_notify_config` | form | `file_id`, `mode` | 3 |
| `add_chart` | sheet | `sheet_id`, `chart_type`, `data_range`, `drawing_id` | 14 |
| `add_comment` | sheet | — | 7 |
| `add_conditional_format` | sheet | `ranges`, `rule` | 5 |
| `add_custom_sheet_view` | sheet | — | 9 |
| `add_defined_name` | sheet | `file_id`, `name`, `formula` | 4 |
| `add_float_image` | sheet | — | 10 |
| `add_pivot_table` | sheet | — | 11 |
| `add_protect_range` | sheet | `sheet_id` | 5 |
| `calculate_formulas` | sheet | — | 4 |
| `calculate_single_formula` | sheet | — | 6 |
| `clear_border` | sheet | — | 8 |
| `convert_cell_image_to_float_image` | sheet | — | 7 |
| `convert_float_image_to_cell_image` | sheet | — | 6 |
| `copy_sheet` | sheet | — | 4 |
| `delete_chart` | sheet | — | 4 |
| `delete_protect_range` | sheet | `protect_range_id` | 4 |
| `delete_range` | sheet | — | 8 |
| `get_cell_style` | sheet | — | 7 |
| `get_charts` | sheet | — | 3 |
| `get_comment_anchors` | sheet | — | 3 |
| `get_conditional_format` | sheet | `sheet_id` | 4 |
| `get_custom_sheet_views` | sheet | — | 3 |
| `get_defined_names` | sheet | `file_id` | 2 |
| `get_dimension_size` | sheet | — | 5 |
| `get_pivot_table_detail` | sheet | — | 4 |
| `get_protect_ranges` | sheet | `sheet_id` | 3 |
| `get_sheet_object_list` | sheet | — | 10 |
| `insert_range` | sheet | — | 8 |
| `move_dimension` | sheet | — | 7 |
| `move_sheet` | sheet | — | 4 |
| `multi_add_float_image` | sheet | — | 3 |
| `remove_comment` | sheet | — | 4 |
| `remove_conditional_format` | sheet | `sheet_id` | 5 |
| `remove_custom_sheet_view` | sheet | — | 4 |
| `remove_defined_name` | sheet | `file_id`, `id` | 3 |
| `remove_float_image` | sheet | — | 4 |
| `remove_pivot_table` | sheet | — | 4 |
| `reverse_revision` | sheet | `target_version` | 3 |
| `set_border` | sheet | — | 10 |
| `set_data_validation` | sheet | `type` | 11 |
| `set_dimension_visible` | sheet | `sheet_id`, `ranges` | 4 |
| `set_private_range` | sheet | — | 5 |
| `set_range_value_by_csv` | sheet | `csv_data` | 6 |
| `set_sheet_visible` | sheet | `sheet_id`, `visible` | 4 |
| `set_show_zeros` | sheet | `sheet_id`, `show_zeros` | 4 |
| `sort_range` | sheet | — | 10 |
| `update_chart` | sheet | — | 12 |
| `update_comment` | sheet | — | 6 |
| `update_conditional_format` | sheet | `sheet_id`, `cf_id`, `ranges`, `rule` | 6 |
| `update_defined_name` | sheet | `file_id`, `id`, `name`, `formula` | 5 |
| `update_filter` | sheet | — | 9 |
| `update_float_image` | sheet | — | 5 |
| `update_pivot_table` | sheet | — | 19 |
| `update_protect_range` | sheet | `protect_range_id`, `range` | 5 |
| `validate_file_data` | sheet | — | 4 |
| `slide_add_page_with_jsx` | slide | `jsx_code` | 4 |
| `slide_append_notes_text` | slide | `page_index`, `text` | 4 |
| `slide_export_pages_to_image_urls` | slide | — | 6 |
| `slide_get_design` | slide | — | 2 |
| `slide_get_notes_text` | slide | `page_index` | 3 |
| `slide_get_table_info` | slide | `page_index`, `shape_id` | 5 |
| `slide_set_design` | slide | — | 3 |
| `slide_set_hyperlink` | slide | — | 10 |
| `slide_set_text` | slide | — | 7 |
| `slide_set_text_body_properties` | slide | — | 6 |
| `slide_update_chart_axis` | slide | — | 14 |
| `slide_update_chart_data_labels` | slide | — | 16 |
| `slide_update_chart_gridlines` | slide | — | 7 |
| `slide_update_chart_legend` | slide | — | 8 |
| `slide_update_chart_series_style` | slide | — | 10 |
| `slide_update_chart_title` | slide | — | 8 |
| `slide_update_chart_trendline` | slide | — | 15 |
| `slide_update_guide_lists` | slide | `presentation_guides`, `page_guides` | 4 |

刷新：`../../scripts/tier2_refresh.js` 重新拉四端点并与基线比对。

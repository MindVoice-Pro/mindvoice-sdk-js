// Сгенерировано из опубликованной OpenAPI-спецификации. Обновляйте через npm run generate.
type JsonValue = null | boolean | number | string | JsonValue[] | {
    [key: string]: JsonValue;
};
export interface paths {
    "/v1/workspaces": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Workspaces
         * @description Возвращает список workspace текущего principal.
         */
        get: operations["listWorkspaces"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Overview
         * @description Возвращает обзор workspace после проверки доступа.
         */
        get: operations["getWorkspaceOverview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/recordings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Recordings
         * @description Возвращает список записей с фильтрами.
         */
        get: operations["listRecordings"];
        put?: never;
        /**
         * Upload Recording
         * @description Загружает аудиофайл с выбранным сроком хранения после проверки доступа к данным.
         */
        post: operations["uploadRecording"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/recordings/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Import Recording
         * @description Создаёт карточку записи и ставит скачивание прямой ссылки в очередь.
         */
        post: operations["importRecording"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/recordings/{recording_id}/import/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Retry Recording Import
         * @description Повторяет неудавшийся импорт с сохранением ID и необязательной заменой ссылки.
         */
        post: operations["retryRecordingImport"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/recordings/{recording_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Recording
         * @description Возвращает одну аудиозапись.
         */
        get: operations["getRecording"];
        put?: never;
        post?: never;
        /**
         * Delete Recording
         * @description Удаляет исходный файл и возвращает сохранённую карточку со статусом deleted.
         */
        delete: operations["deleteRecording"];
        options?: never;
        head?: never;
        /**
         * Update Recording
         * @description Обновляет имя и metadata аудиозаписи без изменения исходного объекта storage.
         */
        patch: operations["updateRecording"];
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/recordings/{recording_id}/annul": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Annul Recording
         * @description Аннулирует запись после проверки прав, сохраняя карточку и результаты для истории.
         */
        post: operations["annulRecording"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/recordings/{recording_id}/download": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Download Recording
         * @description Возвращает исходный аудиофайл через backend proxy.
         */
        get: operations["downloadRecording"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/recordings/{recording_id}/audio-analysis/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Retry Audio Analysis
         * @description Повторно ставит неудавшийся анализ аудиозаписи в очередь.
         */
        post: operations["retryRecordingAudioAnalysis"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/transcription-scenarios": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Scenarios
         * @description Возвращает отфильтрованную серверную страницу сценариев с общим количеством.
         */
        get: operations["listTranscriptionScenarios"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/transcription-scenarios/{scenario_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Scenario
         * @description Возвращает один сценарий транскрибации.
         */
        get: operations["getTranscriptionScenario"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/transcription-scenarios/{scenario_id}/activation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Activate Scenario
         * @description Меняет active у сценария транскрибации.
         */
        post: operations["setTranscriptionScenarioActive"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/transcription-scenarios/{scenario_id}/executions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Executions
         * @description Возвращает серверную страницу истории доступного сценария.
         */
        get: operations["listTranscriptionScenarioExecutions"];
        put?: never;
        /**
         * Create Execution
         * @description Запускает сценарий транскрибации для выбранных или подходящих записей.
         */
        post: operations["startTranscriptionScenarioExecution"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/recordings/{recording_id}/transcription-runs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Run
         * @description Создает запуск транскрибации.
         */
        post: operations["startTranscriptionRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/transcription-runs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Runs
         * @description Возвращает полную страницу запусков с серверными фильтрами и счётчиками.
         */
        get: operations["listTranscriptionRuns"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/transcription-runs/{run_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Run
         * @description Возвращает один запуск транскрибации.
         */
        get: operations["getTranscriptionRun"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/recordings/{recording_id}/transcript": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Transcript
         * @description Возвращает последний transcript записи.
         */
        get: operations["getRecordingTranscript"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/transcription-runs/{run_id}/transcript": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Run Transcript
         * @description Возвращает текст именно выбранного запуска транскрибации.
         */
        get: operations["getTranscript"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/transcription-runs/{run_id}/transcript/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Run Transcript Export
         * @description Скачивает текст выбранного запуска в формате субтитров или TXT.
         */
        get: operations["exportTranscript"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/transcription-runs/{run_id}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Retry Run
         * @description Создаёт новую попытку после ошибки, сохраняя предыдущий запуск.
         */
        post: operations["retryTranscriptionRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/transcription-runs/{run_id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cancel Run
         * @description Отменяет queued/processing запуск с сохранением автора и времени.
         */
        post: operations["cancelTranscriptionRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/transcription-runs/{run_id}/annul": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Annul Run
         * @description Аннулирует завершённый или неудачный запуск с проверкой роли, scope и изоляции Workspace.
         */
        post: operations["annulTranscriptionRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-criteria": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Analysis Criteria
         * @description Ищет существующие критерии для выбора без создания нового вопроса.
         */
        get: operations["searchAnalysisCriteria"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-scenarios": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Scenarios
         * @description Возвращает отфильтрованную серверную страницу сценариев с общим количеством.
         */
        get: operations["listAnalysisScenarios"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-scenarios/{scenario_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Scenario
         * @description Возвращает один сценарий анализа.
         */
        get: operations["getAnalysisScenario"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-scenarios/{scenario_id}/activation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Activate Scenario
         * @description Меняет active у сценария анализа.
         */
        post: operations["setAnalysisScenarioActive"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-scenarios/{scenario_id}/executions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Executions
         * @description Возвращает серверную страницу истории доступного сценария.
         */
        get: operations["listAnalysisScenarioExecutions"];
        put?: never;
        /**
         * Create Execution
         * @description Запускает сценарий анализа для выбранных или подходящих транскрибаций.
         */
        post: operations["startAnalysisScenarioExecution"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/recordings/{recording_id}/analysis-runs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Run
         * @description Создает запуск анализа.
         */
        post: operations["startAnalysisRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-runs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Runs
         * @description Возвращает серверную страницу анализа со всеми состояниями и фильтрами.
         */
        get: operations["listAnalysisRuns"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-runs/{run_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Run
         * @description Возвращает полную карточку по стабильному ID запуска.
         */
        get: operations["getAnalysisRun"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-results/{result_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Result By Id
         * @description Разрешает старую прямую ссылку результата без поиска по страницам.
         */
        get: operations["getAnalysisResult"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-runs/{run_id}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Repeat Run
         * @description Повторяет завершённый анализ для той же версии транскрибации.
         */
        post: operations["retryAnalysisRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-runs/{run_id}/annul": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Annul Run
         * @description Аннулирует готовый результат с проверкой роли, scope и изоляции Workspace.
         */
        post: operations["annulAnalysisRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-runs/{run_id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cancel Run
         * @description Отменяет анализ с проверкой роли, scope и доступности записи.
         */
        post: operations["cancelAnalysisRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/recordings/{recording_id}/analysis-results/{analysis_run_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Result
         * @description Возвращает результат анализа конкретного запуска.
         */
        get: operations["getRecordingAnalysisResult"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-results": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Results
         * @description Возвращает страницу результатов анализа с фильтрами по записи, транскрибации и сценарию.
         */
        get: operations["listAnalysisResults"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-criterion-templates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Criterion Templates
         * @description Возвращает общий локализованный каталог участнику Workspace.
         */
        get: operations["listAnalysisCriterionTemplates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workspaces/{workspace_id}/analysis-criterion-templates/{template_id}/versions/{version}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Criterion Template
         * @description Возвращает сохранённую редакцию критерия с проверкой доступа.
         */
        get: operations["getAnalysisCriterionTemplateVersion"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /**
         * ActivationRequest
         * @description Запрос изменения активности сценария.
         */
        ActivationRequest: {
            /**
             * Active
             * @description Активность.
             */
            active: boolean;
        };
        /**
         * AnalysisAnswer
         * @description Типизированное сообщение AnalysisAnswer.
         * @example {
         *       "confidence": 0.9,
         *       "criterion": {
         *         "criterion_code": "issue_resolved",
         *         "criterion_id": "crit-323d701d-7e12-42f5-ab5e-6f379d3e7082",
         *         "criterion_version": 1,
         *         "flag_when": false,
         *         "severity": "medium",
         *         "title": "Вопрос решён",
         *         "type": "boolean"
         *       },
         *       "evidence": [
         *         {
         *           "text": "Я уточню цену и перезвоню.",
         *           "time_range": {
         *             "end_seconds": 14.8,
         *             "start_seconds": 12.5
         *           }
         *         }
         *       ],
         *       "explanation": "Вопрос требует дополнительного ответа.",
         *       "value": {
         *         "boolean_value": false
         *       }
         *     }
         */
        AnalysisAnswer: {
            /** @description Типизированное значение. */
            value: components["schemas"]["AnswerValue"];
            /**
             * Confidence
             * @description Уверенность модели.
             */
            confidence?: number;
            /**
             * Explanation
             * @description Объяснение ответа.
             */
            explanation?: string;
            /**
             * Evidence
             * @description Подтверждающие цитаты.
             */
            evidence: components["schemas"]["Evidence"][];
            /** @description Снимок критерия из запуска. */
            criterion: components["schemas"]["AnswerCriterion"];
            /**
             * Is Critical
             * @description Отклонение по правилу исторического критерия; вычисляется сервером.
             * @default false
             */
            is_critical?: boolean;
        };
        /**
         * AnalysisCriterionGroup
         * @description Группа одного сценария; код сохраняется при перестановке и клонировании.
         */
        AnalysisCriterionGroup: {
            /** Id */
            id: string;
            /** Code */
            code: string;
            /** Title */
            title: string;
            /**
             * Weight
             * @description Порядковый номер группы, не коэффициент оценки.
             */
            weight?: number;
        };
        /**
         * AnalysisCriterionSearchResponse
         * @description До пяти актуальных критериев текущего Workspace для повторного использования.
         */
        AnalysisCriterionSearchResponse: {
            /**
             * Criteria
             * @description Найденные вопросы с постоянной идентичностью и актуальным определением.
             */
            criteria: components["schemas"]["AnalysisQuestion"][];
        };
        /**
         * AnalysisQuestion
         * @description Типизированное сообщение AnalysisQuestion.
         * @example {
         *       "criterion_code": "issue_resolved",
         *       "criterion_id": "crit-323d701d-7e12-42f5-ab5e-6f379d3e7082",
         *       "criterion_version": 1,
         *       "flag_when": false,
         *       "prompt": "Решён ли вопрос клиента?",
         *       "required": true,
         *       "severity": "medium",
         *       "title": "Вопрос решён",
         *       "type": "boolean"
         *     }
         */
        AnalysisQuestion: {
            /**
             * Title
             * @description Название критерия.
             */
            title: string;
            /**
             * Type
             * @description Тип критерия.
             * @enum {string}
             */
            type: "boolean" | "text" | "list";
            /**
             * Prompt
             * @description Инструкция модели.
             */
            prompt: string;
            /**
             * Enabled
             * @description Участвует ли критерий в анализе этого сценария. При отсутствии поля критерий включён.
             * @default true
             */
            enabled?: boolean;
            /**
             * Required
             * @description Обязательность ответа.
             * @default true
             */
            required?: boolean;
            /**
             * Flag When
             * @description Значение булевого ответа, означающее отклонение.
             */
            flag_when?: boolean;
            /**
             * Severity
             * @description Важность отклонения.
             * @default none
             * @enum {string}
             */
            severity?: "none" | "low" | "medium" | "high";
            /**
             * Options
             * @description Варианты списочного критерия; ключи уникальны.
             */
            options?: components["schemas"]["QuestionOption"][];
            /**
             * Selection Mode
             * @description Режим выбора.
             * @default single
             * @enum {string}
             */
            selection_mode?: "single" | "multiple";
            /**
             * Allow No Answer
             * @description Допустим пустой выбор.
             * @default true
             */
            allow_no_answer?: boolean;
            /**
             * Id
             * @description Прежнее поле идентификатора критерия; при сохранении совпадает с criterion_id в формате crit-UUID.
             */
            id?: string;
            /**
             * Criterion Id
             * @description Постоянный идентификатор критерия Workspace в формате crit-UUID.
             */
            criterion_id: string;
            /**
             * Criterion Version
             * @description Неизменяемая версия определения критерия.
             */
            criterion_version: number;
            /**
             * Criterion Code
             * @description Символьный код критерия. Для нового кода требуется от 1 до 64 символов: строчные a-z, цифры и _. Неизменённый код сохранённого критерия сверяется с его идентификатором.
             */
            criterion_code: string;
            /**
             * Analytics Action
             * @description Решение при изменении вопроса: объединить или создать отдельный критерий; только запрос.
             * @enum {string}
             */
            analytics_action?: "same" | "new";
            /**
             * Group Id
             * @description ID группы в этом сценарии; null для критерия без группы.
             */
            group_id?: string | null;
            /**
             * Weight
             * @description Сквозной порядковый номер 1..N, не коэффициент оценки.
             */
            weight?: number;
            /**
             * Additional Prompt
             * @description Необязательный промпт этого определения критерия; пустое значение эквивалентно отсутствию.
             */
            additional_prompt?: string | null;
        };
        /**
         * AnalysisQuestionInput
         * @description Новый или выбранный вопрос при создании сценария.
         * @example {
         *       "flag_when": false,
         *       "prompt": "Решён ли вопрос клиента?",
         *       "required": true,
         *       "severity": "medium",
         *       "title": "Вопрос решён",
         *       "type": "boolean"
         *     }
         */
        AnalysisQuestionInput: {
            /**
             * Title
             * @description Название критерия.
             */
            title: string;
            /**
             * Type
             * @description Тип критерия.
             * @enum {string}
             */
            type: "boolean" | "text" | "list";
            /**
             * Prompt
             * @description Инструкция модели.
             */
            prompt: string;
            /**
             * Enabled
             * @description Участвует ли критерий в анализе этого сценария. При отсутствии поля критерий включён.
             * @default true
             */
            enabled?: boolean;
            /**
             * Required
             * @description Обязательность ответа.
             * @default true
             */
            required?: boolean;
            /**
             * Flag When
             * @description Значение булевого ответа, означающее отклонение.
             */
            flag_when?: boolean;
            /**
             * Severity
             * @description Важность отклонения.
             * @default none
             * @enum {string}
             */
            severity?: "none" | "low" | "medium" | "high";
            /**
             * Options
             * @description Варианты списочного критерия; ключи уникальны.
             */
            options?: components["schemas"]["QuestionOption"][];
            /**
             * Selection Mode
             * @description Режим выбора.
             * @default single
             * @enum {string}
             */
            selection_mode?: "single" | "multiple";
            /**
             * Allow No Answer
             * @description Допустим пустой выбор.
             * @default true
             */
            allow_no_answer?: boolean;
            /**
             * Id
             * @description Прежнее поле идентификатора критерия; при сохранении совпадает с criterion_id в формате crit-UUID.
             */
            id?: string;
            /**
             * Criterion Id
             * @description Постоянный идентификатор критерия Workspace в формате crit-UUID.
             */
            criterion_id?: string;
            /**
             * Criterion Version
             * @description Неизменяемая версия определения критерия.
             */
            criterion_version?: number;
            /**
             * Criterion Code
             * @description Символьный код критерия. Для нового кода требуется от 1 до 64 символов: строчные a-z, цифры и _. Неизменённый код сохранённого критерия сверяется с его идентификатором.
             */
            criterion_code?: string;
            /**
             * Analytics Action
             * @description Решение при изменении вопроса: объединить или создать отдельный критерий; только запрос.
             * @enum {string}
             */
            analytics_action?: "same" | "new";
            /**
             * Group Id
             * @description ID группы в этом сценарии; null для критерия без группы.
             */
            group_id?: string | null;
            /**
             * Weight
             * @description Сквозной порядковый номер 1..N, не коэффициент оценки.
             */
            weight?: number;
            /**
             * Additional Prompt
             * @description Необязательный промпт этого определения критерия; пустое значение эквивалентно отсутствию.
             */
            additional_prompt?: string | null;
        };
        /**
         * AnalysisResultItem
         * @description Публичное представление результата анализа.
         */
        AnalysisResultItem: {
            /**
             * Id
             * @description Идентификатор ресурса; существующие префиксы и формат сохраняются.
             */
            id: string;
            /** @description Дата создания. */
            created_at: components["schemas"]["Timestamp"];
            /** @description Источник данных */
            source: components["schemas"]["AnalysisResultItemSource"];
            /** @description Результат выполнения */
            result: components["schemas"]["AnalysisResultItemResult"];
            /** @description Объём использования */
            usage: components["schemas"]["AnalysisResultItemUsage"];
            /** @description Счётчики результата анализа. */
            statistics: components["schemas"]["AnalysisResultItemStatistics"];
            /** @description Полная карточка аудиофайла с метаданными; возвращается только при include_recording=true. */
            recording?: components["schemas"]["RecordingItem"];
        };
        /**
         * AnalysisResultItemResponse
         * @description Типизированное сообщение AnalysisResultItemResponse.
         */
        AnalysisResultItemResponse: {
            /** @description Типизированное представление ресурса. */
            result: components["schemas"]["AnalysisResultItem"];
        };
        /**
         * AnalysisResultItemResult
         * @description Результат выполнения для AnalysisResultItem.
         */
        AnalysisResultItemResult: {
            /**
             * Summary
             * @description Резюме, тип определяется схемой.
             */
            summary?: string;
            /**
             * Answers
             * @description Типизированные ответы на критерии.
             */
            answers: components["schemas"]["AnalysisAnswer"][];
            /**
             * Is Annulled
             * @description Необратимый признак аннулирования результата; ответы и резюме сохраняются.
             */
            is_annulled: boolean;
            /**
             * Criterion Groups
             * @description Группы в сохранённом порядке; для результата из исторического снимка.
             * @default []
             */
            criterion_groups?: components["schemas"]["AnalysisCriterionGroup"][];
        };
        /**
         * AnalysisResultItemSource
         * @description Источник данных для AnalysisResultItem.
         */
        AnalysisResultItemSource: {
            /**
             * Recording Id
             * @description Идентификатор аудиозаписи.
             */
            recording_id: string;
            /**
             * Analysis Run Id
             * @description Идентификатор запуска анализа.
             */
            analysis_run_id: string;
            /**
             * Transcription Run Id
             * @description Идентификатор запуска транскрибации.
             */
            transcription_run_id: string;
            /**
             * Analysis Scenario Id
             * @description Идентификатор сценария анализа.
             */
            analysis_scenario_id: string;
        };
        /**
         * AnalysisResultItemStatistics
         * @description Счётчики результата анализа по историческим правилам критериев.
         */
        AnalysisResultItemStatistics: {
            /**
             * Critical Count
             * @description Количество критериев с is_critical=true; один критерий даёт не более одного отклонения.
             */
            critical_count: number;
        };
        /**
         * AnalysisResultItemUsage
         * @description Объём использования для AnalysisResultItem.
         */
        AnalysisResultItemUsage: {
            /** @description Количество использованных токенов. */
            token_usage: components["schemas"]["TokenUsage"];
        };
        /**
         * AnalysisResultList
         * @description Типизированное сообщение AnalysisResultList.
         */
        AnalysisResultList: {
            /**
             * Results
             * @description Результаты анализа.
             */
            results: components["schemas"]["AnalysisResultItem"][];
            /** @description Метаданные страницы. */
            pagination: components["schemas"]["Pagination"];
        };
        /**
         * AnalysisRunCreate
         * @description Запрос запуска анализа с необязательным выбором конкретного transcript.
         */
        AnalysisRunCreate: {
            /**
             * Analysis Scenario Id
             * @description Идентификатор сценария анализа.
             */
            analysis_scenario_id: string;
            /**
             * Transcript Id
             * @description Идентификатор текста расшифровки.
             */
            transcript_id?: string;
        };
        /**
         * AnalysisRunDetail
         * @description Полная карточка анализа с неизменным ID запуска и необязательным результатом.
         */
        AnalysisRunDetail: {
            /**
             * Id
             * @description Идентификатор ресурса; существующие префиксы и формат сохраняются.
             */
            id: string;
            /** @description Источник данных */
            source: components["schemas"]["AnalysisRunDetailSource"];
            /** @description Параметры выполнения */
            execution: components["schemas"]["AnalysisRunDetailExecution"];
            /** @description Повторы обработки */
            retry: components["schemas"]["AnalysisRunDetailRetry"];
            /** @description Сведения об ошибке */
            error?: components["schemas"]["AnalysisRunDetailError"];
            /** @description Выбранная модель */
            model: components["schemas"]["AnalysisRunDetailModel"];
            /** @description Финансовые сведения */
            billing: components["schemas"]["AnalysisRunDetailBilling"];
            /** @description Результат выполнения */
            result: components["schemas"]["AnalysisRunDetailResult"];
            /** @description Сводные показатели */
            statistics: components["schemas"]["AnalysisRunDetailStatistics"];
            /**
             * Participants
             * @description Участники из снимка анализа; отсутствуют у старых запусков и в списках.
             */
            participants?: components["schemas"]["TranscriptParticipant"][];
            /**
             * Participant Identities
             * @description Личности из снимка метаданных независимо от физической привязки; отсутствуют в списках.
             */
            participant_identities?: components["schemas"]["TranscriptParticipantIdentity"][];
        };
        /**
         * AnalysisRunDetailBilling
         * @description Финансовые сведения для AnalysisRunDetail.
         */
        AnalysisRunDetailBilling: {
            /** @description Количество использованных токенов. */
            token_usage: components["schemas"]["TokenUsage"];
            /**
             * Cost
             * @description Полная сохранённая стоимость анализа в рублях до скидок и грантов. Поле доступно владельцам и администраторам Workspace, а также API-ключам.
             */
            cost?: string;
            /**
             * Estimated Cost
             * @description Предварительная точная оценка стоимости.
             */
            estimated_cost?: string;
            token_cost?: components["schemas"]["TokenCostBreakdown"];
        };
        /**
         * AnalysisRunDetailError
         * @description Сведения об ошибке для AnalysisRunDetail.
         */
        AnalysisRunDetailError: {
            /**
             * Code
             * @description Стабильный доменный код ошибки.
             */
            code?: string;
            /**
             * Message
             * @description Безопасное пояснение ошибки.
             */
            message?: string;
        };
        /**
         * AnalysisRunDetailExecution
         * @description Параметры выполнения для AnalysisRunDetail.
         */
        AnalysisRunDetailExecution: {
            /**
             * Status
             * @description Состояние ресурса.
             * @enum {string}
             */
            status: "queued" | "processing" | "completed" | "failed" | "cancelled";
            /**
             * Is Test
             * @description Платная проверка сценария.
             * @default false
             */
            is_test?: boolean;
            /** @description Дата создания. */
            created_at: components["schemas"]["Timestamp"];
            /** @description Начало выполнения. */
            started_at?: components["schemas"]["Timestamp"];
            /** @description Дата окончания выполнения. */
            finished_at?: components["schemas"]["Timestamp"];
            /** @description Дата ошибки обработки. */
            failed_at?: components["schemas"]["Timestamp"];
            /** @description Дата отмены. */
            cancelled_at?: components["schemas"]["Timestamp"];
            /**
             * Cancelled By
             * @description Идентификатор отменившего пользователя.
             */
            cancelled_by?: string;
            /**
             * Worker
             * @description Безопасный технический идентификатор обработчика.
             */
            worker?: string;
            /**
             * Processing Duration Sec
             * @description Длительность выполнения, секунды.
             */
            processing_duration_sec?: number;
        };
        /**
         * AnalysisRunDetailModel
         * @description Выбранная модель для AnalysisRunDetail.
         */
        AnalysisRunDetailModel: {
            /**
             * Analysis Scenario Id
             * @description Идентификатор сценария анализа.
             */
            analysis_scenario_id: string;
            /**
             * Analysis Scenario Version
             * @description Версия неизменного сценария анализа.
             */
            analysis_scenario_version: number;
            /**
             * Scenario Name
             * @description Название сценария.
             */
            scenario_name: string;
            /**
             * Display Name
             * @description Модель либо фильтр моделей согласно типу поля.
             */
            display_name: string;
            /**
             * Provider
             * @description Код провайдера.
             */
            provider: string;
            /**
             * Snapshot Id
             * @description Идентификатор неизменного снимка анализа.
             */
            snapshot_id: string;
        };
        /**
         * AnalysisRunDetailResponse
         * @description Типизированное сообщение AnalysisRunDetailResponse.
         */
        AnalysisRunDetailResponse: {
            /** @description Типизированное представление ресурса. */
            run: components["schemas"]["AnalysisRunDetail"];
        };
        /**
         * AnalysisRunDetailResult
         * @description Результат выполнения для AnalysisRunDetail.
         */
        AnalysisRunDetailResult: {
            /**
             * Result Id
             * @description Идентификатор результата, если он создан.
             */
            result_id?: string;
            /**
             * Summary
             * @description Резюме, тип определяется схемой.
             */
            summary?: string;
            /**
             * Summary Status
             * @description Состояние генерации резюме.
             */
            summary_status: string;
            /**
             * Answers
             * @description Типизированные ответы на критерии.
             */
            answers: components["schemas"]["AnalysisAnswer"][];
            /**
             * Is Annulled
             * @description Необратимый признак аннулирования результата; ответы и резюме сохраняются.
             */
            is_annulled: boolean;
            /**
             * Criterion Groups
             * @description Группы в сохранённом порядке; для результата из исторического снимка.
             * @default []
             */
            criterion_groups?: components["schemas"]["AnalysisCriterionGroup"][];
        };
        /**
         * AnalysisRunDetailRetry
         * @description Повторы обработки для AnalysisRunDetail.
         */
        AnalysisRunDetailRetry: {
            /**
             * Retry Of Id
             * @description Исходный запуск при повторе.
             */
            retry_of_id?: string;
            /**
             * Retry Count
             * @description Количество ручных повторов.
             */
            retry_count: number;
            /**
             * Attempt Count
             * @description Число выполненных попыток.
             */
            attempt_count: number;
            /**
             * Max Attempts
             * @description Предельное число попыток.
             */
            max_attempts: number;
            /** @description Следующая попытка. */
            next_attempt_at?: components["schemas"]["Timestamp"];
            /**
             * Retryable
             * @description Разрешён ручной повтор ошибки, включая provider_result_unknown.
             */
            retryable: boolean;
        };
        /**
         * AnalysisRunDetailSource
         * @description Источник данных для AnalysisRunDetail.
         */
        AnalysisRunDetailSource: {
            /**
             * Recording Id
             * @description Идентификатор аудиозаписи.
             */
            recording_id: string;
            /**
             * Transcript Id
             * @description Идентификатор текста расшифровки.
             */
            transcript_id: string;
            /**
             * Transcription Run Id
             * @description Идентификатор запуска транскрибации.
             */
            transcription_run_id: string;
            /** @description Пользовательские либо доменные метаданные; известный системный контракт не скрывается здесь. */
            metadata: components["schemas"]["JsonObject-Output"];
            /** @description Фактическая дата и время исходной записи; поле отсутствует, если дата не задана. */
            recorded_at?: components["schemas"]["Timestamp"];
            /**
             * Download Url
             * @description Защищённая ссылка на исходное аудио; отсутствует для удалённого или недоступного файла.
             */
            download_url?: string;
            /**
             * Recording Status
             * @description Состояние исходного файла, включая deleted.
             */
            recording_status?: string;
            /**
             * Duration Seconds
             * @description Длительность, секунды.
             */
            duration_seconds?: number;
        };
        /**
         * AnalysisRunDetailStatistics
         * @description Сводные показатели для AnalysisRunDetail.
         */
        AnalysisRunDetailStatistics: {
            /**
             * Questions Count
             * @description Количество критериев.
             */
            questions_count: number;
            /**
             * Flags Count
             * @description Число критериев с отклонениями.
             */
            flags_count: number;
        };
        /**
         * AnalysisRunItem
         * @description Публичное представление запуска анализа.
         */
        AnalysisRunItem: {
            /**
             * Id
             * @description Идентификатор ресурса; существующие префиксы и формат сохраняются.
             */
            id: string;
            /** @description Источник данных */
            source: components["schemas"]["AnalysisRunItemSource"];
            /** @description Параметры выполнения */
            execution: components["schemas"]["AnalysisRunItemExecution"];
            /** @description Повторы обработки */
            retry: components["schemas"]["AnalysisRunItemRetry"];
            /** @description Сведения об ошибке */
            error?: components["schemas"]["AnalysisRunItemError"];
            /** @description Выбранная модель */
            model: components["schemas"]["AnalysisRunItemModel"];
            /** @description Финансовые сведения */
            billing: components["schemas"]["AnalysisRunItemBilling"];
        };
        /**
         * AnalysisRunItemBilling
         * @description Финансовые сведения для AnalysisRunItem.
         */
        AnalysisRunItemBilling: {
            /** @description Количество использованных токенов. */
            token_usage: components["schemas"]["TokenUsage"];
            /**
             * Cost
             * @description Полная сохранённая стоимость анализа в рублях до скидок и грантов. Поле доступно владельцам и администраторам Workspace, а также API-ключам.
             */
            cost?: string;
            /**
             * Estimated Cost
             * @description Предварительная точная оценка стоимости.
             */
            estimated_cost?: string;
        };
        /**
         * AnalysisRunItemError
         * @description Сведения об ошибке для AnalysisRunItem.
         */
        AnalysisRunItemError: {
            /**
             * Code
             * @description Стабильный доменный код ошибки.
             */
            code?: string;
            /**
             * Message
             * @description Безопасное пояснение ошибки.
             */
            message?: string;
        };
        /**
         * AnalysisRunItemExecution
         * @description Параметры выполнения для AnalysisRunItem.
         */
        AnalysisRunItemExecution: {
            /**
             * Status
             * @description Состояние ресурса.
             * @enum {string}
             */
            status: "queued" | "processing" | "completed" | "failed" | "cancelled";
            /**
             * Is Test
             * @description Платная проверка сценария.
             * @default false
             */
            is_test?: boolean;
            /** @description Дата создания. */
            created_at: components["schemas"]["Timestamp"];
            /** @description Начало выполнения. */
            started_at?: components["schemas"]["Timestamp"];
            /** @description Дата окончания выполнения. */
            finished_at?: components["schemas"]["Timestamp"];
            /** @description Дата ошибки обработки. */
            failed_at?: components["schemas"]["Timestamp"];
            /** @description Дата отмены. */
            cancelled_at?: components["schemas"]["Timestamp"];
            /**
             * Cancelled By
             * @description Идентификатор отменившего пользователя.
             */
            cancelled_by?: string;
            /**
             * Worker
             * @description Безопасный технический идентификатор обработчика.
             */
            worker?: string;
        };
        /**
         * AnalysisRunItemModel
         * @description Выбранная модель для AnalysisRunItem.
         */
        AnalysisRunItemModel: {
            /**
             * Analysis Scenario Id
             * @description Идентификатор сценария анализа.
             */
            analysis_scenario_id: string;
            /**
             * Analysis Scenario Version
             * @description Версия неизменного сценария анализа.
             */
            analysis_scenario_version: number;
        };
        /**
         * AnalysisRunItemResponse
         * @description Типизированное сообщение AnalysisRunItemResponse.
         */
        AnalysisRunItemResponse: {
            /** @description Типизированное представление ресурса. */
            run: components["schemas"]["AnalysisRunItem"];
        };
        /**
         * AnalysisRunItemRetry
         * @description Повторы обработки для AnalysisRunItem.
         */
        AnalysisRunItemRetry: {
            /**
             * Retry Of Id
             * @description Исходный запуск при повторе.
             */
            retry_of_id?: string;
            /**
             * Retry Count
             * @description Количество ручных повторов.
             */
            retry_count: number;
            /**
             * Attempt Count
             * @description Число выполненных попыток.
             */
            attempt_count: number;
            /**
             * Max Attempts
             * @description Предельное число попыток.
             */
            max_attempts: number;
            /** @description Следующая попытка. */
            next_attempt_at?: components["schemas"]["Timestamp"];
        };
        /**
         * AnalysisRunItemSource
         * @description Источник данных для AnalysisRunItem.
         */
        AnalysisRunItemSource: {
            /**
             * Recording Id
             * @description Идентификатор аудиозаписи.
             */
            recording_id: string;
            /**
             * Transcript Id
             * @description Идентификатор текста расшифровки.
             */
            transcript_id: string;
            /** @description Фактическая дата и время исходной записи; поле отсутствует, если дата не задана. */
            recorded_at?: components["schemas"]["Timestamp"];
        };
        /**
         * AnalysisRunList
         * @description Страница анализа с общим числом строк и счётчиками статусов.
         */
        AnalysisRunList: {
            /**
             * Runs
             * @description Число запусков.
             */
            runs: components["schemas"]["AnalysisRunDetail"][];
            /** @description Метаданные страницы. */
            pagination: components["schemas"]["Pagination"];
            /** @description Сводные показатели. */
            statistics: components["schemas"]["RunStatistics"];
        };
        /**
         * AnalysisScenarioExecutionCreate
         * @description Запрос пакетного запуска сценария анализа.
         */
        AnalysisScenarioExecutionCreate: {
            /**
             * Recording Ids
             * @description Явно выбранные записи; отсутствие означает отбор по сценарию.
             */
            recording_ids?: string[];
            /**
             * Idempotency Key
             * @description Ключ повторяемой операции в прежней области уникальности; повтор не создаёт новое выполнение.
             */
            idempotency_key?: string;
        };
        /**
         * AnalysisScenarioExecutionItem
         * @description Агрегированный результат пакетного запуска сценария.
         */
        AnalysisScenarioExecutionItem: {
            /**
             * Id
             * @description Идентификатор ресурса; существующие префиксы и формат сохраняются.
             */
            id: string;
            /**
             * Scenario Id
             * @description Идентификатор сценария.
             */
            scenario_id: string;
            /**
             * Scenario Type
             * @description Домен сценария.
             */
            scenario_type: string;
            /**
             * Trigger Type
             * @description Способ запуска сценария.
             * @enum {string}
             */
            trigger_type: "manual" | "auto" | "scheduled";
            /** @description Параметры выполнения */
            execution: components["schemas"]["AnalysisScenarioExecutionItemExecution"];
            /** @description Сводные показатели */
            statistics: components["schemas"]["AnalysisScenarioExecutionItemStatistics"];
        };
        /**
         * AnalysisScenarioExecutionItemExecution
         * @description Параметры выполнения для app__analysis__schemas__ScenarioExecutionItem.
         */
        AnalysisScenarioExecutionItemExecution: {
            /**
             * Status
             * @description Состояние ресурса.
             */
            status: string;
            /** @description Дата создания. */
            created_at: components["schemas"]["Timestamp"];
            /** @description Начало выполнения. */
            started_at?: components["schemas"]["Timestamp"];
            /** @description Дата окончания выполнения. */
            finished_at?: components["schemas"]["Timestamp"];
            /**
             * Preparation Status
             * @description Этап подготовки пакета: ожидание, отбор и создание задач, завершение либо ошибка.
             * @default completed
             * @enum {string}
             */
            preparation_status?: "pending" | "preparing" | "completed" | "failed";
            /**
             * Preparation Error Code
             * @description Безопасный код ошибки подготовки пакета.
             */
            preparation_error_code?: string;
        };
        /**
         * AnalysisScenarioExecutionItemResponse
         * @description Типизированное сообщение app__analysis__schemas__ScenarioExecutionItemResponse.
         */
        AnalysisScenarioExecutionItemResponse: {
            /** @description Состояние выполнения. */
            execution: components["schemas"]["AnalysisScenarioExecutionItem"];
        };
        /**
         * AnalysisScenarioExecutionItemStatistics
         * @description Сводные показатели для app__analysis__schemas__ScenarioExecutionItem.
         */
        AnalysisScenarioExecutionItemStatistics: {
            /**
             * Total Count
             * @description Количество элементов выборки.
             */
            total_count: number;
            /**
             * Queued Count
             * @description Число элементов в очереди.
             */
            queued_count: number;
            /**
             * Processing Count
             * @description Число элементов в обработке.
             */
            processing_count: number;
            /**
             * Completed Count
             * @description Количество успешно завершённых элементов.
             */
            completed_count: number;
            /**
             * Failed Count
             * @description Число ошибочных элементов.
             */
            failed_count: number;
            /**
             * Duration Seconds
             * @description Длительность, секунды.
             */
            duration_seconds: number;
            /**
             * Preparation Total Count
             * @description Размер снимка файлов; поле отсутствует до завершения отбора.
             */
            preparation_total_count?: number;
            /**
             * Preparation Processed Count
             * @description Число проверенных файлов снимка, включая пропущенные.
             * @default 0
             */
            preparation_processed_count?: number;
            /**
             * Preparation Skipped Count
             * @description Число файлов, ставших недоступными для запуска во время подготовки.
             * @default 0
             */
            preparation_skipped_count?: number;
        };
        /**
         * AnalysisScenarioExecutionList
         * @description Возвращает страницу пакетных исполнений сценария.
         */
        AnalysisScenarioExecutionList: {
            /**
             * Executions
             * @description Типизированная коллекция результатов соответствующего домена.
             */
            executions: components["schemas"]["AnalysisScenarioExecutionItem"][];
            /** @description Метаданные страницы. */
            pagination: components["schemas"]["Pagination"];
        };
        /**
         * AnalysisScenarioItem
         * @description Публичное представление сценария анализа.
         */
        AnalysisScenarioItem: {
            /**
             * Id
             * @description Идентификатор ресурса; существующие префиксы и формат сохраняются.
             */
            id: string;
            /**
             * Name
             * @description Название.
             */
            name: string;
            /**
             * Description
             * @description Описание.
             */
            description?: string;
            /**
             * Status
             * @description Состояние ресурса.
             */
            status: string;
            /**
             * Version
             * @description Версия ресурса или схемы.
             */
            version: number;
            /**
             * Active
             * @description Активность.
             */
            active: boolean;
            /** @description Настройки анализа */
            analysis: components["schemas"]["AnalysisScenarioItemAnalysis"];
            /** @description Настройки формирования резюме */
            summary_generation: components["schemas"]["AnalysisScenarioItemSummaryGeneration"];
            /** @description Условия запуска */
            trigger: components["schemas"]["AnalysisScenarioItemTrigger"];
            /** @description Сведения о создании и изменении */
            audit: components["schemas"]["AnalysisScenarioItemAudit"];
            /** @description Сводные показатели */
            statistics: components["schemas"]["AnalysisScenarioItemStatistics"];
        };
        /**
         * AnalysisScenarioItemAnalysis
         * @description Настройки анализа для AnalysisScenarioItem.
         */
        AnalysisScenarioItemAnalysis: {
            /**
             * Llm Model Id
             * @description Идентификатор LLM-модели.
             */
            llm_model_id: string;
            /**
             * Pre Prompt
             * @description Инструкция перед критериями.
             */
            pre_prompt?: string;
            /**
             * Include Recording Description
             * @description Передавать описание исходной записи как дополнительный контекст анализа и общей сводки.
             */
            include_recording_description: boolean;
            /**
             * Questions
             * @description Критерии с уникальными ключами.
             */
            questions: components["schemas"]["AnalysisQuestion"][];
            /** @description Настройки выбранной LLM-модели. Таймаут не является настройкой сценария: STT всегда 1200 секунд, LLM всегда 120 секунд; timeout_seconds и прежние алиасы запрещены. */
            model_settings: components["schemas"]["ModelSettings"];
            /** @description Дополнительные настройки выбранного провайдера. Таймаут не является настройкой сценария: STT всегда 1200 секунд, LLM всегда 120 секунд; timeout_seconds и прежние алиасы запрещены. */
            advanced_settings: components["schemas"]["ProviderOptions"];
            /**
             * Criterion Groups
             * @description Группы в сохранённом порядке; для результата из исторического снимка.
             * @default []
             */
            criterion_groups?: components["schemas"]["AnalysisCriterionGroup"][];
        };
        /**
         * AnalysisScenarioItemAudit
         * @description Сведения о создании и изменении для AnalysisScenarioItem.
         */
        AnalysisScenarioItemAudit: {
            /**
             * Created By
             * @description Автор создания.
             */
            created_by?: string;
            /**
             * Cloned From Id
             * @description Исходный сценарий клонирования.
             */
            cloned_from_id?: string;
            /** @description Дата создания. */
            created_at: components["schemas"]["Timestamp"];
            /** @description Дата последнего изменения. */
            updated_at: components["schemas"]["Timestamp"];
        };
        /**
         * AnalysisScenarioItemResponse
         * @description Типизированное сообщение AnalysisScenarioItemResponse.
         */
        AnalysisScenarioItemResponse: {
            /** @description Отбор по сценариям. */
            scenario: components["schemas"]["AnalysisScenarioItem"];
        };
        /**
         * AnalysisScenarioItemStatistics
         * @description Сводные показатели для AnalysisScenarioItem.
         */
        AnalysisScenarioItemStatistics: {
            /**
             * Runs
             * @description Число запусков.
             */
            runs: number;
            /**
             * Success Runs
             * @description Успешные запуски.
             */
            success_runs: number;
            /**
             * Failed Runs
             * @description Число неуспешных запусков.
             */
            failed_runs: number;
            /** @description Последний запуск. */
            last_run_at?: components["schemas"]["Timestamp"];
        };
        /**
         * AnalysisScenarioItemSummaryGeneration
         * @description Настройки формирования резюме для AnalysisScenarioItem.
         */
        AnalysisScenarioItemSummaryGeneration: {
            /**
             * Enabled
             * @description Генерация резюме включена.
             */
            enabled: boolean;
            /**
             * Prompt
             * @description Инструкция резюме.
             */
            prompt?: string;
            /** @description Независимые параметры сэмплирования сводки; отсутствие в старом сценарии сохраняет наследование анализа. Таймаут не является настройкой сценария: STT всегда 1200 секунд, LLM всегда 120 секунд; timeout_seconds и прежние алиасы запрещены. */
            model_settings?: components["schemas"]["AnalysisSummaryModelSettings"];
        };
        /**
         * AnalysisScenarioItemTrigger
         * @description Условия запуска для AnalysisScenarioItem.
         */
        AnalysisScenarioItemTrigger: {
            /**
             * Trigger Type
             * @description Способ запуска сценария.
             * @enum {string}
             */
            trigger_type: "manual" | "auto" | "scheduled";
            /** @description Расписание, формат определяется схемой. */
            schedule?: components["schemas"]["ScenarioSchedule"];
            /** @description Условия отбора текстов расшифровки. */
            source_filter: components["schemas"]["AnalysisSourceFilter"];
        };
        /**
         * AnalysisScenarioList
         * @description Возвращает серверную страницу сценариев и размер полной выборки.
         */
        AnalysisScenarioList: {
            /**
             * Scenarios
             * @description Типизированная коллекция результатов соответствующего домена.
             */
            scenarios: components["schemas"]["AnalysisScenarioItem"][];
            /** @description Метаданные страницы. */
            pagination: components["schemas"]["Pagination"];
        };
        /**
         * AnalysisSourceFilter
         * @description Описывает фильтры источника анализа в именах параметров списка транскрибаций.
         */
        AnalysisSourceFilter: {
            /**
             * Type
             * @description Тип ресурса или настройки.
             * @default all
             */
            type?: string;
            /**
             * Transcription Scenario Id
             * @description Идентификатор сценария распознавания.
             */
            transcription_scenario_id?: string;
            /**
             * Source Scenario Id
             * @description Прежний alias сценария источника. Используйте transcription_scenario_id; одновременно задавать разные значения нельзя.
             */
            source_scenario_id?: string;
            /**
             * Transcription Id
             * @description Прежний фильтр текста расшифровки.
             */
            transcription_id?: string;
            /**
             * Job Id
             * @description Идентификатор пакетного выполнения.
             */
            job_id?: string;
            /**
             * File Id
             * @description Идентификатор исходной записи; прежний поисковый фильтр сохраняется.
             */
            file_id?: string;
            /**
             * Search
             * @description Поисковая строка.
             */
            search?: string;
            /**
             * Status
             * @description Состояние ресурса.
             */
            status?: string[];
            /**
             * Scenario
             * @description Отбор по сценариям.
             */
            scenario?: string[];
            /**
             * Model
             * @description Модель либо фильтр моделей согласно типу поля.
             */
            model?: string[];
            /**
             * Has Summary
             * @description Резюме уже сформировано.
             */
            has_summary?: boolean;
            /**
             * Has Diarization
             * @description Фактическое наличие непустых меток дикторов в результате транскрибации.
             */
            has_diarization?: boolean;
            /**
             * Words From
             * @description Минимум слов.
             */
            words_from?: number;
            /**
             * Words To
             * @description Максимум слов.
             */
            words_to?: number;
            /**
             * Created From
             * @description Нижняя граница даты создания.
             */
            created_from?: string;
            /**
             * Created To
             * @description Верхняя граница даты создания.
             */
            created_to?: string;
            /**
             * Metadata Filters
             * @description Условия сравнения метаданных.
             */
            metadata_filters?: components["schemas"]["MetadataFilter"][];
            /**
             * Metadata Logic
             * @description Связь плоских условий метаданных; по умолчанию И.
             * @enum {string}
             */
            metadata_logic?: "and" | "or";
            /** @description Дерево условий И/ИЛИ; не совмещается с непустым metadata_filters. */
            metadata_group?: components["schemas"]["MetadataGroup"];
            /**
             * Only Without Analysis
             * @description Только транскрибации без успешного неаннулированного анализа по любому сценарию.
             * @default false
             */
            only_without_analysis?: boolean;
        };
        /**
         * AnalysisSummaryModelSettings
         * @description Параметры сэмплирования сводки AI-анализа.
         */
        AnalysisSummaryModelSettings: {
            /**
             * Temperature
             * @description Температура сводки, по умолчанию 0.3 для новой формы.
             */
            temperature?: number;
            /**
             * Top P
             * @description Top P сводки, по умолчанию 0.8 для новой формы.
             */
            top_p?: number;
        };
        /**
         * AnalysisTemplateItem
         * @description Локализованная неизменяемая редакция универсального критерия.
         */
        AnalysisTemplateItem: {
            /**
             * Id
             * @description Идентификатор ресурса; существующие префиксы и формат сохраняются.
             */
            id: string;
            /**
             * Version
             * @description Версия ресурса или схемы.
             */
            version: number;
            /**
             * Category
             * @description Категория услуги или шаблона.
             */
            category: string;
            /**
             * Category Label
             * @description Название категории.
             */
            category_label: string;
            /**
             * Locale
             * @description Язык шаблона.
             */
            locale: string;
            /**
             * Name
             * @description Название.
             */
            name: string;
            /**
             * Description
             * @description Описание.
             */
            description: string;
            /** @description Критерий или его подпись. */
            question: components["schemas"]["AnalysisQuestionInput"];
        };
        /**
         * AnalysisTemplateItemResponse
         * @description Типизированное сообщение AnalysisTemplateItemResponse.
         */
        AnalysisTemplateItemResponse: {
            /** @description Типизированное представление ресурса. */
            template: components["schemas"]["AnalysisTemplateItem"];
        };
        /**
         * AnalysisTemplateList
         * @description Актуальные редакции каталога с учётом выбранной категории.
         */
        AnalysisTemplateList: {
            /**
             * Templates
             * @description Типизированная коллекция результатов соответствующего домена.
             */
            templates: components["schemas"]["AnalysisTemplateItem"][];
            /** @description Метаданные страницы. */
            pagination: components["schemas"]["Pagination"];
        };
        /**
         * AnswerCriterion
         * @description Неизменный снимок критерия для отображения ответа и отклонения.
         */
        AnswerCriterion: {
            /**
             * Title
             * @description Название критерия.
             */
            title: string;
            /**
             * Type
             * @description Тип ответа.
             * @enum {string}
             */
            type: "boolean" | "text" | "list";
            /**
             * Severity
             * @description Важность отклонения.
             * @enum {string}
             */
            severity: "none" | "low" | "medium" | "high";
            /**
             * Flag When
             * @description Булево значение, означающее отклонение.
             */
            flag_when?: boolean;
            /**
             * Options
             * @description Варианты ответа из сохранённой версии сценария запуска.
             */
            options?: components["schemas"]["QuestionOption"][];
            /**
             * Criterion Id
             * @description Постоянный идентификатор критерия Workspace в формате crit-UUID.
             */
            criterion_id: string;
            /**
             * Criterion Version
             * @description Неизменяемая версия определения критерия.
             */
            criterion_version: number;
            /**
             * Criterion Code
             * @description Символьный код критерия. Для нового кода требуется от 1 до 64 символов: строчные a-z, цифры и _. Неизменённый код сохранённого критерия сверяется с его идентификатором.
             */
            criterion_code: string;
            /**
             * Group Id
             * @description ID группы в этом сценарии; null для критерия без группы.
             */
            group_id?: string | null;
            /**
             * Weight
             * @description Сквозной порядковый номер 1..N, не коэффициент оценки.
             */
            weight?: number;
            /**
             * Additional Prompt
             * @description Необязательный промпт этого определения критерия; пустое значение эквивалентно отсутствию.
             */
            additional_prompt?: string | null;
        };
        /**
         * AnswerValue
         * @description Ровно один вид ответа; protobuf oneof value. Список обёрнут в message, так как repeated нельзя поместить в oneof.
         * @example {
         *       "selected_options": {
         *         "options": [
         *           {
         *             "key": "follow_up",
         *             "label": "Перезвонить"
         *           }
         *         ]
         *       }
         *     }
         */
        AnswerValue: {
            /**
             * Boolean Value
             * @description Булев ответ, включая false.
             */
            boolean_value?: boolean;
            /**
             * Text Value
             * @description Текстовый ответ, включая пустую строку.
             */
            text_value?: string;
            /** @description Выбранные варианты с кодами и историческими названиями; options=[] означает отсутствие выбора. */
            selected_options?: components["schemas"]["SelectedOptions"];
        } & ({
            /**
             * Boolean Value
             * @description Булев ответ, включая false.
             */
            boolean_value: boolean;
            text_value?: never;
            selected_options?: never;
        } | {
            boolean_value?: never;
            /**
             * Text Value
             * @description Текстовый ответ, включая пустую строку.
             */
            text_value: string;
            selected_options?: never;
        } | {
            boolean_value?: never;
            text_value?: never;
            /** @description Выбранные варианты с кодами и историческими названиями; options=[] означает отсутствие выбора. */
            selected_options: components["schemas"]["SelectedOptions"];
        });
        /**
         * ApiError
         * @description Типизированное сообщение ApiError.
         */
        ApiError: {
            /**
             * Code
             * @description Стабильный доменный код; не HTTP-код и не имя исключения.
             */
            code: string;
            /**
             * Message
             * @description Безопасное сообщение на русском языке.
             */
            message: string;
            /**
             * Violations
             * @description Ошибки полей; пустой массив при отсутствии.
             */
            violations: components["schemas"]["FieldViolation"][];
            /** @description Безопасные дополнительные сведения, например поддерживаемые форматы. */
            details?: components["schemas"]["JsonObject-Output"];
            /**
             * Request Id
             * @description Технический идентификатор обращения; без секретов и пользовательских данных.
             */
            request_id?: string;
        };
        /**
         * AudioInfo
         * @description Типизированное сообщение AudioInfo.
         */
        AudioInfo: {
            /**
             * Container Format
             * @description Контейнер, например MP3.
             */
            container_format?: string;
            /**
             * Codec
             * @description Кодек.
             */
            codec?: string;
            /**
             * Bitrate Kbps
             * @description Битрейт, килобиты в секунду.
             */
            bitrate_kbps?: number;
            /**
             * Bitrate Mode
             * @description Режим битрейта.
             */
            bitrate_mode?: string;
            /**
             * Sample Rate Hz
             * @description Частота дискретизации, Гц.
             */
            sample_rate_hz?: number;
            /**
             * Channels
             * @description Количество каналов.
             */
            channels?: number;
            /**
             * Channel Layout
             * @description Расположение каналов.
             */
            channel_layout?: string;
            /**
             * Bit Depth
             * @description Битовая глубина.
             */
            bit_depth?: number;
            /**
             * Encoder
             * @description Имя кодировщика.
             */
            encoder?: string;
            /**
             * Original Created At
             * @description Исходный текст даты из тегов; может не быть RFC 3339.
             */
            original_created_at?: string;
            /**
             * Duration Seconds
             * @description Точная длительность из аудиодиагностики, секунды.
             */
            duration_seconds?: number;
            /** @description Диагностика качества аудио. */
            quality?: components["schemas"]["AudioQuality"];
            /** @description Произвольные строковые теги аудиофайла. */
            tags?: components["schemas"]["StringMap"];
            /**
             * Sample Format
             * @description Формат отсчётов: целочисленный или с плавающей точкой.
             * @enum {string}
             */
            sample_format?: "integer" | "float";
        };
        /**
         * AudioOptimization
         * @description Длительности и доля исключённых участков по завершённым запускам.
         */
        AudioOptimization: {
            /** Original Duration Seconds */
            original_duration_seconds: number;
            /** Processed Duration Seconds */
            processed_duration_seconds: number;
            /** Removed Duration Seconds */
            removed_duration_seconds: number;
            /** Removed Percent */
            removed_percent: number;
        };
        /**
         * AudioQuality
         * @description Типизированное сообщение AudioQuality.
         */
        AudioQuality: {
            /**
             * Silence Seconds
             * @description Суммарная тишина, секунды.
             */
            silence_seconds?: number;
            /**
             * Peak Dbfs
             * @description Пиковый уровень dBFS.
             */
            peak_dbfs?: number;
            /**
             * Has Clipping
             * @description Есть цифровой клиппинг.
             */
            has_clipping?: boolean;
            /**
             * Clipped Samples Ratio
             * @description Доля клиппированных отсчётов от 0 до 1.
             */
            clipped_samples_ratio?: number;
            /**
             * Average Loudness Lufs
             * @description Средняя громкость LUFS.
             */
            average_loudness_lufs?: number;
            /**
             * Warning
             * @description Предупреждение о качестве.
             */
            warning?: string;
        };
        /**
         * DateBoundary
         * @description Граница фильтра: календарная дата YYYY-MM-DD либо момент RFC 3339. Смысл календарной верхней границы описан для конкретного фильтра; это string в protobuf, а не Timestamp.
         * @example 2026-09-30
         * @example 2026-09-30T10:00:00Z
         */
        DateBoundary: string;
        /**
         * DecimalValue
         * @description Точное десятичное число без экспоненты; protobuf string с Decimal-валидацией.
         * @example 0.07851
         */
        DecimalValue: string;
        /**
         * ErrorResponse
         * @description Типизированное сообщение ErrorResponse.
         */
        ErrorResponse: {
            /** @description Безопасные сведения об ошибке. */
            error: components["schemas"]["ApiError"];
        };
        /**
         * Evidence
         * @description Типизированное сообщение Evidence.
         */
        Evidence: {
            /** @description Смещения в исходном аудио, секунды. */
            time_range: components["schemas"]["TimeRange"];
            /**
             * Text
             * @description Подтверждающий фрагмент текста расшифровки.
             */
            text: string;
            /**
             * Speaker Id
             * @description Идентификатор говорящего.
             */
            speaker_id?: string;
            /** @description Абсолютное положение цитаты в исходном аудио. */
            absolute_time_range?: components["schemas"]["TimeRange"];
        };
        /**
         * FieldViolation
         * @description Типизированное сообщение FieldViolation.
         */
        FieldViolation: {
            /**
             * Field Path
             * @description Путь поля в snake_case, индексы массива через точку.
             */
            field_path: string;
            /**
             * Code
             * @description Машинный код нарушения.
             */
            code: string;
            /**
             * Message
             * @description Объяснение на русском языке.
             */
            message: string;
        };
        /**
         * IntegerMap
         * @description Словарь счётчиков, protobuf map<string, int32>.
         * @example {
         *       "completed": 3
         *     }
         */
        IntegerMap: {
            [key: string]: number;
        };
        /**
         * JsonObject
         * @description Произвольный JSON-объект, protobuf Struct. Ключи определяет интеграция, а не API.
         * @example {
         *       "field_1": "value_1",
         *       "field_2": "value_2",
         *       "field_3": [
         *         "value_3"
         *       ]
         *     }
         */
        "JsonObject-Input": {
            [key: string]: components["schemas"]["JsonValue"];
        };
        /**
         * JsonObject
         * @description Произвольный JSON-объект, protobuf Struct. Ключи определяет интеграция, а не API.
         * @example {
         *       "field_1": "value_1",
         *       "field_2": "value_2",
         *       "field_3": [
         *         "value_3"
         *       ]
         *     }
         */
        "JsonObject-Output": {
            [key: string]: components["schemas"]["JsonValue"];
        };
        /**
         * MetadataFilter
         * @description Типизированное сообщение MetadataFilter.
         */
        MetadataFilter: {
            /**
             * Field
             * @description Ключ пользовательских метаданных.
             */
            field: string;
            /**
             * Operator
             * @description Оператор сравнения.
             * @enum {string}
             */
            operator: "equals" | "not_equals" | "contains" | "exists" | "in" | "not_in" | "date_from" | "date_to" | "num_from" | "num_to";
            /** @description Значение сравнения; тип проверяется в зависимости от operator. */
            value?: components["schemas"]["JsonValue"];
            /**
             * Include Empty
             * @description Включать отсутствующие, null и пустые строки; только для in/not_in.
             */
            include_empty?: boolean;
        };
        /**
         * MetadataGroup
         * @description Группа условий метаданных; максимум 5 уровней, 100 условий и 200 узлов.
         */
        MetadataGroup: {
            /**
             * Logic
             * @default and
             * @enum {string}
             */
            logic?: "and" | "or";
            /** Conditions */
            conditions: (components["schemas"]["MetadataFilter"] | components["schemas"]["MetadataGroup"])[];
        };
        /**
         * ModelSettings
         * @description Типизированное сообщение ModelSettings.
         */
        ModelSettings: {
            /**
             * Temperature
             * @description Температура генерации; допустимый диапазон определяется моделью.
             */
            temperature?: number;
            /**
             * Top P
             * @description Параметр top-p.
             */
            top_p?: number;
            /** @description Остальные разрешённые параметры выбранной модели, проверяемые её каталогом. */
            provider_options?: components["schemas"]["JsonObject-Output"];
        };
        /**
         * Pagination
         * @description Метаданные страницы. Возможности пагинации конкретного пути не расширяются автоматически.
         */
        Pagination: {
            /**
             * Page Size
             * @description Запрошенный размер страницы; 0 только там, где текущий API разрешает его.
             */
            page_size: number;
            /**
             * Offset
             * @description Смещение страницы в отфильтрованной выборке.
             */
            offset?: number;
            /**
             * Total Count
             * @description Количество всей отфильтрованной выборки, а не страницы; целое число uint32.
             */
            total_count?: number;
        };
        /**
         * ProviderOptions
         * @description Типизированное сообщение ProviderOptions.
         */
        ProviderOptions: {
            /** @description Параметры конкретного провайдера; схема проверяется по каталогу выбранной модели. */
            values: components["schemas"]["JsonObject-Output"];
        };
        /**
         * QuestionOption
         * @description Типизированное сообщение QuestionOption.
         */
        QuestionOption: {
            /**
             * Key
             * @description Уникальный символьный код варианта. Для нового кода требуется от 1 до 64 символов: строчные a-z, цифры и _. Прежний код можно сохранить при использовании той же версии критерия.
             */
            key: string;
            /**
             * Label
             * @description Название варианта.
             */
            label: string;
            /**
             * Is Critical
             * @description Вариант отмечен как отклонение в историческом определении критерия.
             * @default false
             */
            is_critical?: boolean;
        };
        /**
         * RecognitionSettings
         * @description Типизированное сообщение RecognitionSettings.
         */
        RecognitionSettings: {
            /**
             * Language
             * @description Код языка распознавания.
             */
            language?: string;
            /**
             * Diarization
             * @description Разделение по говорящим.
             */
            diarization?: boolean;
            /**
             * Punctuation
             * @description Автоматическая пунктуация.
             */
            punctuation?: boolean;
            /** @description Разрешённые параметры STT, не вошедшие в общие поля. Существующие ключи сохраняются. */
            provider_options?: components["schemas"]["JsonObject-Output"];
        };
        /**
         * RecordingFilter
         * @description Типизированное сообщение RecordingFilter.
         */
        RecordingFilter: {
            /** @description Нижняя граница даты загрузки. */
            uploaded_from?: components["schemas"]["DateBoundary"];
            /** @description Верхняя граница загрузки; календарная дата включает весь день. */
            uploaded_to?: components["schemas"]["DateBoundary"];
            /**
             * Status
             * @description Допустимые состояния.
             */
            status?: string[];
            /**
             * Source
             * @description Источники загрузки. Scenario выбирает все сценарии хранилища.
             */
            source?: string[];
            /**
             * Search
             * @description Поиск имени записи.
             */
            search?: string;
            /**
             * File Id
             * @description Идентификатор записи.
             */
            file_id?: string;
            /**
             * Duration From
             * @description Минимум длительности, секунды.
             */
            duration_from?: number;
            /**
             * Duration To
             * @description Максимум длительности, секунды.
             */
            duration_to?: number;
            /**
             * Size From
             * @description Минимум размера, МиБ.
             */
            size_from?: number;
            /**
             * Size To
             * @description Максимум размера, МиБ.
             */
            size_to?: number;
            /**
             * Silence Ratio From
             * @description Минимальная доля тишины, проценты.
             */
            silence_ratio_from?: number;
            /**
             * Silence Ratio To
             * @description Максимальная доля тишины, проценты.
             */
            silence_ratio_to?: number;
            /**
             * Metadata Filters
             * @description Условия сравнения метаданных.
             */
            metadata_filters?: components["schemas"]["MetadataFilter"][];
            /**
             * Only Without Transcription
             * @description Только записи без текста расшифровки.
             */
            only_without_transcription?: boolean;
            /**
             * Dedup Policy
             * @description Политика отбора уже обработанных файлов; действующие значения сохраняются.
             */
            dedup_policy?: string;
            /**
             * Metadata Logic
             * @description Связь плоских условий метаданных; по умолчанию И.
             * @enum {string}
             */
            metadata_logic?: "and" | "or";
            /** @description Дерево условий И/ИЛИ; не совмещается с непустым metadata_filters. */
            metadata_group?: components["schemas"]["MetadataGroup"];
        };
        /**
         * RecordingImport
         * @description Запрос асинхронного скачивания аудиофайла по прямой ссылке.
         * @example {
         *       "file": {
         *         "filename": "call.mp3",
         *         "url": "https://example.com/audio/call.mp3"
         *       },
         *       "metadata": {
         *         "branch_id": "BR-102"
         *       },
         *       "storage": {
         *         "retention_days": 30
         *       }
         *     }
         */
        RecordingImport: {
            /**
             * Description
             * @description Описание записи. Максимум 1 048 576 байт в UTF-8.
             */
            description?: string;
            /** @description Ключи верхнего уровня metadata: от 1 до 64 символов, только строчные a-z, цифры 0-9 и _. Проверяется полная исходная строка без нормализации; цифра и _ допустимы в начале. Значения и ключи вложенных объектов этим правилом не ограничены. Неподходящий ключ возвращает 422 до сохранения и постановки задачи. Значения новых полей и измененные значения проверяются по типу, настроенному администратором Workspace. text (также необъявленное поле): любое JSON-значение; строка верхнего уровня максимум 8192 Unicode-символов, включая пробелы, переносы строк и табуляцию. integer: JSON-целое число; number и currency: конечное JSON-число (целое или дробное); отрицательные числа допустимы. boolean: только true или false. date: строка даты или даты и времени ISO 8601, часовой пояс необязателен. url: абсолютный HTTP(S) URL с именем хоста, без пробельных символов. employee_name и participant_name: непустая строка. employee_id и participant_id: непустая строка или целое число, в том числе отрицательное. Для типов кроме text значение null недопустимо; преобразование строк в числа/boolean не выполняется. Ошибка типа: 422 validation_error с error.details.field (символьный код) и field_type; ошибка длины text: 422 с error.details.field, code и max_length=8192. Значение в ошибку не передается. Если поле удаляется из каталога, запрос с этим кодом получает 409 до завершения удаления. */
            metadata?: components["schemas"]["JsonObject-Input"];
            /** @description Свойства файла */
            file: components["schemas"]["RecordingImportFile"];
            /** @description Хранение и срок удаления */
            storage?: components["schemas"]["RecordingImportStorage"];
            /** @description Фактическое время записи. */
            audio?: components["schemas"]["RecordingImportAudio"];
            /**
             * Check Duplicates
             * @description Проверять SHA-256 среди неудалённых исходников текущего Workspace. false разрешает повторную загрузку.
             * @default true
             */
            check_duplicates?: boolean;
        };
        /**
         * RecordingImportAudio
         * @description Фактическое начало импортируемой записи.
         */
        RecordingImportAudio: {
            /** @description Фактическое начало записи, ISO 8601 с часовым поясом. */
            recorded_at?: components["schemas"]["Timestamp"];
        };
        /**
         * RecordingImportFile
         * @description Свойства файла для RecordingImport.
         */
        RecordingImportFile: {
            /**
             * Url
             * @description URL или HTTP-путь согласно формату поля.
             */
            url: string;
            /**
             * Filename
             * @description Имя файла.
             */
            filename?: string;
        };
        /**
         * RecordingImportRetry
         * @description Запрос повторного импорта с необязательной заменой истёкшей ссылки.
         */
        RecordingImportRetry: {
            /**
             * Url
             * @description URL или HTTP-путь согласно формату поля.
             */
            url?: string;
            /**
             * Check Duplicates
             * @description Меняет проверку дублей для повторного импорта; отсутствие сохраняет прежний выбор.
             */
            check_duplicates?: boolean;
        };
        /**
         * RecordingImportStorage
         * @description Хранение и срок удаления для RecordingImport.
         */
        RecordingImportStorage: {
            /**
             * Retention Days
             * @description Срок хранения, дни.
             */
            retention_days?: number;
        };
        /**
         * RecordingItem
         * @description Аудиозапись: файл, аудиодиагностика, хранение, обработка, импорт и статистика.
         * @example {
         *       "audio": {
         *         "duration_seconds": 300,
         *         "recorded_at": "2026-09-30T09:55:00Z",
         *         "technical": {
         *           "bitrate_kbps": 128,
         *           "channel_layout": "mono",
         *           "channels": 1,
         *           "codec": "mp3",
         *           "container_format": "MP3",
         *           "duration_seconds": 300.12,
         *           "quality": {
         *             "average_loudness_lufs": -18.5,
         *             "clipped_samples_ratio": 0,
         *             "has_clipping": false,
         *             "peak_dbfs": -1.2,
         *             "silence_seconds": 3.42
         *           },
         *           "sample_rate_hz": 44100,
         *           "tags": {
         *             "title": "Звонок клиента"
         *           }
         *         }
         *       },
         *       "file": {
         *         "checksum": "64d0f3027c7d2e51b3d0f1e74db735f6b4fe75bc3508599d24861f151b0ca0fe",
         *         "checksum_algorithm": "sha256",
         *         "download_url": "/v1/workspaces/ws-550e8400-e29b-41d4-a716-446655440000/recordings/fl-550e8400-e29b-41d4-a716-446655440000/download",
         *         "filename": "call-7781.mp3",
         *         "mime_type": "audio/mpeg",
         *         "size_bytes": "8421120"
         *       },
         *       "id": "fl-550e8400-e29b-41d4-a716-446655440000",
         *       "metadata": {
         *         "branch_id": "BR-102",
         *         "employee_name": "Иван Петров",
         *         "tags": [
         *           "входящий"
         *         ]
         *       },
         *       "processing": {
         *         "finished_at": "2026-09-30T10:00:05Z",
         *         "started_at": "2026-09-30T10:00:01Z",
         *         "status": "completed"
         *       },
         *       "source": "API",
         *       "statistics": {
         *         "analyses_count": 0,
         *         "transcriptions_count": 1
         *       },
         *       "storage": {
         *         "retention_expires_at": "2026-10-30T10:00:00Z",
         *         "retention_hours": 720,
         *         "uploaded_at": "2026-09-30T10:00:00Z"
         *       }
         *     }
         */
        RecordingItem: {
            /**
             * Id
             * @description Идентификатор ресурса; существующие префиксы и формат сохраняются.
             */
            id: string;
            /**
             * Source
             * @description Источник записи. Scenario обозначает импорт по сценарию хранилища.
             */
            source: string;
            /**
             * Description
             * @description Описание записи. Максимум 1 048 576 байт в UTF-8.
             */
            description?: string;
            /** @description Пользовательские либо доменные метаданные; известный системный контракт не скрывается здесь. */
            metadata: components["schemas"]["JsonObject-Output"];
            /** @description Свойства файла */
            file: components["schemas"]["RecordingItemFile"];
            /** @description Параметры аудиозаписи */
            audio?: components["schemas"]["RecordingItemAudio"];
            /** @description Хранение и срок удаления */
            storage: components["schemas"]["RecordingItemStorage"];
            /** @description Состояние обработки */
            processing: components["schemas"]["RecordingItemProcessing"];
            /** @description Состояние импорта */
            import_state?: components["schemas"]["RecordingItemImportState"];
            /** @description Сводные показатели */
            statistics: components["schemas"]["RecordingItemStatistics"];
        };
        /**
         * RecordingItemAudio
         * @description Параметры аудиозаписи для RecordingItem.
         */
        RecordingItemAudio: {
            /**
             * Duration Seconds
             * @description Длительность, секунды.
             */
            duration_seconds?: number;
            /** @description Время записи разговора. */
            recorded_at?: components["schemas"]["Timestamp"];
            /** @description Результат технического анализа аудио; отсутствует до готовности. */
            technical?: components["schemas"]["AudioInfo"];
        };
        /**
         * RecordingItemFile
         * @description Свойства файла для RecordingItem.
         */
        RecordingItemFile: {
            /**
             * Filename
             * @description Имя файла.
             */
            filename: string;
            /**
             * Mime Type
             * @description MIME-тип аудиофайла.
             */
            mime_type?: string;
            /** @description Размер файла в байтах. */
            size_bytes?: components["schemas"]["UInt64Value"];
            /**
             * Checksum
             * @description Контрольная сумма файла.
             */
            checksum?: string;
            /**
             * Checksum Algorithm
             * @description Алгоритм контрольной суммы.
             */
            checksum_algorithm: string;
            /**
             * Download Url
             * @description Авторизованный HTTP-путь скачивания; внутренний storage URL не раскрывается.
             */
            download_url?: string;
        };
        /**
         * RecordingItemImportState
         * @description Состояние импорта для RecordingItem.
         */
        RecordingItemImportState: {
            /**
             * Attempt Count
             * @description Число попыток импорта.
             * @default 0
             */
            attempt_count?: number;
            /** @description Дата следующей попытки импорта. */
            next_attempt_at?: components["schemas"]["Timestamp"];
            /**
             * Error Code
             * @description Безопасный машинный код ошибки импорта.
             */
            error_code?: string;
            /**
             * Error Message
             * @description Безопасное пояснение ошибки импорта.
             */
            error_message?: string;
            /** @description Дата успешного скачивания. */
            downloaded_at?: components["schemas"]["Timestamp"];
        };
        /**
         * RecordingItemProcessing
         * @description Состояние обработки для RecordingItem.
         */
        RecordingItemProcessing: {
            /**
             * Status
             * @description Статус записи; duplicate означает отклонённый по checksum импорт без сохранённого исходника.
             * @enum {string}
             */
            status: "download_pending" | "downloading" | "download_retry_wait" | "download_failed" | "duplicate" | "queued" | "processing" | "completed" | "failed" | "deleted";
            /** @description Начало обработки файла. */
            started_at?: components["schemas"]["Timestamp"];
            /** @description Завершение обработки файла. */
            finished_at?: components["schemas"]["Timestamp"];
        };
        /**
         * RecordingItemResponse
         * @description Типизированное сообщение RecordingItemResponse.
         * @example {
         *       "recording": {
         *         "audio": {
         *           "duration_seconds": 300,
         *           "recorded_at": "2026-09-30T09:55:00Z",
         *           "technical": {
         *             "bitrate_kbps": 128,
         *             "channel_layout": "mono",
         *             "channels": 1,
         *             "codec": "mp3",
         *             "container_format": "MP3",
         *             "duration_seconds": 300.12,
         *             "quality": {
         *               "average_loudness_lufs": -18.5,
         *               "clipped_samples_ratio": 0,
         *               "has_clipping": false,
         *               "peak_dbfs": -1.2,
         *               "silence_seconds": 3.42
         *             },
         *             "sample_rate_hz": 44100,
         *             "tags": {
         *               "title": "Звонок клиента"
         *             }
         *           }
         *         },
         *         "file": {
         *           "checksum": "64d0f3027c7d2e51b3d0f1e74db735f6b4fe75bc3508599d24861f151b0ca0fe",
         *           "checksum_algorithm": "sha256",
         *           "download_url": "/v1/workspaces/ws-550e8400-e29b-41d4-a716-446655440000/recordings/fl-550e8400-e29b-41d4-a716-446655440000/download",
         *           "filename": "call-7781.mp3",
         *           "mime_type": "audio/mpeg",
         *           "size_bytes": "8421120"
         *         },
         *         "id": "fl-550e8400-e29b-41d4-a716-446655440000",
         *         "metadata": {
         *           "branch_id": "BR-102",
         *           "employee_name": "Иван Петров",
         *           "tags": [
         *             "входящий"
         *           ]
         *         },
         *         "processing": {
         *           "finished_at": "2026-09-30T10:00:05Z",
         *           "started_at": "2026-09-30T10:00:01Z",
         *           "status": "completed"
         *         },
         *         "source": "API",
         *         "statistics": {
         *           "analyses_count": 0,
         *           "transcriptions_count": 1
         *         },
         *         "storage": {
         *           "retention_expires_at": "2026-10-30T10:00:00Z",
         *           "retention_hours": 720,
         *           "uploaded_at": "2026-09-30T10:00:00Z"
         *         }
         *       }
         *     }
         */
        RecordingItemResponse: {
            /** @description Типизированное представление ресурса. */
            recording: components["schemas"]["RecordingItem"];
        };
        /**
         * RecordingItemStatistics
         * @description Сводные показатели для RecordingItem.
         */
        RecordingItemStatistics: {
            /**
             * Transcriptions Count
             * @description Число текстов расшифровки записи.
             */
            transcriptions_count: number;
            /**
             * Analyses Count
             * @description Число успешно завершённых нетестовых запусков анализа записи.
             */
            analyses_count: number;
        };
        /**
         * RecordingItemStorage
         * @description Хранение и срок удаления для RecordingItem.
         */
        RecordingItemStorage: {
            /** @description Время загрузки в хранилище. */
            uploaded_at: components["schemas"]["Timestamp"];
            /**
             * Retention Hours
             * @description Зафиксированный срок хранения, часы.
             */
            retention_hours?: number;
            /** @description Дата планового удаления исходника. */
            retention_expires_at?: components["schemas"]["Timestamp"];
            /** @description Дата удаления. */
            deleted_at?: components["schemas"]["Timestamp"];
            /**
             * Deleted By
             * @description Идентификатор удалившего пользователя.
             */
            deleted_by?: string;
            /**
             * Is Annulled
             * @description Запись исключена из дальнейшей работы; удаление аудио само по себе её не аннулирует.
             * @default false
             */
            is_annulled?: boolean;
            /** @description Дата аннулирования записи. */
            annulled_at?: components["schemas"]["Timestamp"];
            /**
             * Annulled By User Id
             * @description Идентификатор пользователя, аннулировавшего запись.
             */
            annulled_by_user_id?: string;
        };
        /**
         * RecordingList
         * @description Cursor-страница списка аудиозаписей.
         * @example {
         *       "pagination": {
         *         "offset": 0,
         *         "page_size": 50,
         *         "total_count": 1
         *       },
         *       "recordings": [
         *         {
         *           "audio": {
         *             "duration_seconds": 300,
         *             "recorded_at": "2026-09-30T09:55:00Z",
         *             "technical": {
         *               "bitrate_kbps": 128,
         *               "channel_layout": "mono",
         *               "channels": 1,
         *               "codec": "mp3",
         *               "container_format": "MP3",
         *               "duration_seconds": 300.12,
         *               "quality": {
         *                 "average_loudness_lufs": -18.5,
         *                 "clipped_samples_ratio": 0,
         *                 "has_clipping": false,
         *                 "peak_dbfs": -1.2,
         *                 "silence_seconds": 3.42
         *               },
         *               "sample_rate_hz": 44100,
         *               "tags": {
         *                 "title": "Звонок клиента"
         *               }
         *             }
         *           },
         *           "file": {
         *             "checksum": "64d0f3027c7d2e51b3d0f1e74db735f6b4fe75bc3508599d24861f151b0ca0fe",
         *             "checksum_algorithm": "sha256",
         *             "download_url": "/v1/workspaces/ws-550e8400-e29b-41d4-a716-446655440000/recordings/fl-550e8400-e29b-41d4-a716-446655440000/download",
         *             "filename": "call-7781.mp3",
         *             "mime_type": "audio/mpeg",
         *             "size_bytes": "8421120"
         *           },
         *           "id": "fl-550e8400-e29b-41d4-a716-446655440000",
         *           "metadata": {
         *             "branch_id": "BR-102",
         *             "employee_name": "Иван Петров",
         *             "tags": [
         *               "входящий"
         *             ]
         *           },
         *           "processing": {
         *             "finished_at": "2026-09-30T10:00:05Z",
         *             "started_at": "2026-09-30T10:00:01Z",
         *             "status": "completed"
         *           },
         *           "source": "API",
         *           "statistics": {
         *             "analyses_count": 0,
         *             "transcriptions_count": 1
         *           },
         *           "storage": {
         *             "retention_expires_at": "2026-10-30T10:00:00Z",
         *             "retention_hours": 720,
         *             "uploaded_at": "2026-09-30T10:00:00Z"
         *           }
         *         }
         *       ],
         *       "statistics": {
         *         "status_counts": {
         *           "completed": 1
         *         },
         *         "total_count": "1",
         *         "total_duration_seconds": 300,
         *         "total_size_bytes": "8421120"
         *       }
         *     }
         */
        RecordingList: {
            /**
             * Recordings
             * @description Типизированная коллекция результатов соответствующего домена.
             */
            recordings: components["schemas"]["RecordingItem"][];
            /** @description Метаданные страницы. */
            pagination: components["schemas"]["Pagination"];
            /** @description Сводные показатели. */
            statistics: components["schemas"]["RecordingStatistics"];
        };
        /**
         * RecordingStatistics
         * @description Типизированное сообщение RecordingStatistics.
         */
        RecordingStatistics: {
            /** @description Количество записей во всей отфильтрованной выборке. */
            total_count: components["schemas"]["UInt64Value"];
            /** @description Байты живых исходников, исключая удалённые файлы. */
            total_size_bytes: components["schemas"]["UInt64Value"];
            /**
             * Total Duration Seconds
             * @description Суммарная длительность отфильтрованных записей, секунды.
             */
            total_duration_seconds: number;
            /** @description Количество записей по состояниям, включая deleted. */
            status_counts: components["schemas"]["IntegerMap"];
        };
        /**
         * RecordingUpdate
         * @description Запрос изменения пользовательских полей аудиозаписи.
         * @example {
         *       "file": {
         *         "filename": "Уточнение стоимости.mp3"
         *       },
         *       "metadata": {
         *         "branch_id": "BR-102"
         *       },
         *       "update_mask": "file.filename,metadata"
         *     }
         */
        RecordingUpdate: {
            /** @description Ключи верхнего уровня metadata: от 1 до 64 символов, только строчные a-z, цифры 0-9 и _. Проверяется полная исходная строка без нормализации; цифра и _ допустимы в начале. Значения и ключи вложенных объектов этим правилом не ограничены. Прежний неподходящий ключ можно удалить или передать с неизменным JSON-значением; изменение его значения и добавление новых неподходящих ключей возвращают 422. Чтение и фильтрация прежних ключей сохраняются. Значения новых полей и измененные значения проверяются по типу, настроенному администратором Workspace. text (также необъявленное поле): любое JSON-значение; строка верхнего уровня максимум 8192 Unicode-символов, включая пробелы, переносы строк и табуляцию. integer: JSON-целое число; number и currency: конечное JSON-число (целое или дробное); отрицательные числа допустимы. boolean: только true или false. date: строка даты или даты и времени ISO 8601, часовой пояс необязателен. url: абсолютный HTTP(S) URL с именем хоста, без пробельных символов. employee_name и participant_name: непустая строка. employee_id и participant_id: непустая строка или целое число, в том числе отрицательное. Для типов кроме text значение null недопустимо; преобразование строк в числа/boolean не выполняется. Ошибка типа: 422 validation_error с error.details.field (символьный код) и field_type; ошибка длины text: 422 с error.details.field, code и max_length=8192. Значение в ошибку не передается. Если поле удаляется из каталога, запрос с этим кодом получает 409 до завершения удаления. PATCH заменяет весь объект metadata; неизмененные исторические значения, в том числе не соответствующие типу или превышающие лимит, можно сохранить либо удалить. */
            metadata?: components["schemas"]["JsonObject-Input"];
            /** @description Свойства файла */
            file?: components["schemas"]["RecordingUpdateFile"];
            /** @description Параметры аудиозаписи */
            audio?: components["schemas"]["RecordingUpdateAudio"];
            /**
             * Update Mask
             * @description Обязательная маска изменяемых полей через запятую, пути в lowerCamelCase как в ProtoJSON FieldMask. В JSON payload имена snake_case. Поле в маске без значения сбрасывает optional-поле; для repeated/map в маске отсутствие значения означает []/{}. Обязательные поля сбрасывать нельзя.
             */
            update_mask: string;
        };
        /**
         * RecordingUpdateAudio
         * @description Параметры аудиозаписи для RecordingUpdate.
         */
        RecordingUpdateAudio: {
            /** @description Время записи разговора. */
            recorded_at?: components["schemas"]["Timestamp"];
        };
        /**
         * RecordingUpdateFile
         * @description Свойства файла для RecordingUpdate.
         */
        RecordingUpdateFile: {
            /**
             * Filename
             * @description Имя файла.
             */
            filename?: string;
        };
        /**
         * RunStatistics
         * @description Типизированное сообщение RunStatistics.
         */
        RunStatistics: {
            /** @description Число запусков каждого состояния во всей отфильтрованной выборке. */
            status_counts: components["schemas"]["IntegerMap"];
        };
        /**
         * ScenarioSchedule
         * @description Типизированное сообщение ScenarioSchedule.
         */
        ScenarioSchedule: {
            /**
             * Frequency
             * @description Частота.
             * @enum {string}
             */
            frequency: "hourly" | "daily" | "weekly";
            /**
             * Time
             * @description Локальное время.
             */
            time?: string;
            /**
             * Weekday
             * @description День недели: понедельник=0, воскресенье=6.
             */
            weekday?: number;
            /**
             * Timezone
             * @description Часовой пояс IANA, проверяется сервером.
             */
            timezone: string;
        };
        /**
         * SelectedOption
         * @description Выбранный вариант ответа из исторического снимка сценария.
         */
        SelectedOption: {
            /**
             * Key
             * @description Код выбранного варианта.
             */
            key: string;
            /**
             * Label
             * @description Историческое название; отсутствует, если его невозможно восстановить.
             */
            label?: string;
            /**
             * Is Critical
             * @description Вариант отмечен как отклонение в историческом определении критерия.
             * @default false
             */
            is_critical?: boolean;
        };
        /**
         * SelectedOptions
         * @description Выбранные варианты в порядке ответа модели, включая пустой выбор.
         */
        SelectedOptions: {
            /**
             * Options
             * @description Выбранные варианты; пустой массив означает отсутствие выбора.
             */
            options: components["schemas"]["SelectedOption"][];
        };
        /**
         * StringMap
         * @description Словарь строк, protobuf map<string, string>.
         * @example {
         *       "title": "Звонок клиента"
         *     }
         */
        StringMap: {
            [key: string]: string;
        };
        /**
         * SummaryDetail
         * @description Типизированное сообщение SummaryDetail.
         */
        SummaryDetail: {
            /**
             * Overview
             * @description Обзор разговора.
             */
            overview: string;
            /**
             * Topics
             * @description Темы разговора.
             */
            topics: string[];
            /**
             * Key Events
             * @description Ключевые события; исходное поле keyEvents.
             */
            key_events: string[];
            /**
             * Problems
             * @description Обнаруженные проблемы.
             */
            problems: string[];
        };
        /**
         * TextStatistics
         * @description Типизированное сообщение TextStatistics.
         */
        TextStatistics: {
            /**
             * Word Count
             * @description Количество слов.
             */
            word_count: number;
            /**
             * Characters With Spaces
             * @description Количество символов с пробелами.
             */
            characters_with_spaces: number;
            /**
             * Characters Without Spaces
             * @description Количество символов без пробелов.
             */
            characters_without_spaces: number;
        };
        /**
         * TimeRange
         * @description Типизированное сообщение TimeRange.
         */
        TimeRange: {
            /**
             * Start Seconds
             * @description Начало относительно начала аудиозаписи, секунды.
             */
            start_seconds: number;
            /**
             * End Seconds
             * @description Конец относительно начала аудиозаписи, секунды; не меньше начала.
             */
            end_seconds: number;
        };
        /**
         * Timestamp
         * Format: date-time
         * @description Момент времени RFC 3339; ответы нормализованы в UTC, protobuf Timestamp.
         * @example 2026-09-30T10:00:00Z
         */
        Timestamp: string;
        /**
         * TokenCostBreakdown
         * @description Раздельные точные стоимости входных и выходных токенов.
         * @example {
         *       "currency": "RUB",
         *       "input_cost": "0.05123",
         *       "output_cost": "0.02728"
         *     }
         */
        TokenCostBreakdown: {
            /** @description Стоимость входных токенов после тарификации. */
            input_cost?: components["schemas"]["DecimalValue"];
            /** @description Стоимость выходных токенов после тарификации. */
            output_cost?: components["schemas"]["DecimalValue"];
            /**
             * Currency
             * @description Валюта расчёта.
             */
            currency?: string;
        };
        /**
         * TokenUsage
         * @description Типизированное сообщение TokenUsage.
         * @example {
         *       "input_tokens": "8120",
         *       "output_tokens": "740",
         *       "total_tokens": "8860"
         *     }
         */
        TokenUsage: {
            /** @description Входные токены. */
            input_tokens: components["schemas"]["UInt64Value"];
            /** @description Выходные токены. */
            output_tokens: components["schemas"]["UInt64Value"];
            /** @description Всего токенов. */
            total_tokens: components["schemas"]["UInt64Value"];
            /** @description Закэшированные входные токены, если доступны. */
            cached_input_tokens?: components["schemas"]["UInt64Value"];
            /** @description Токены рассуждения, если доступны. */
            reasoning_tokens?: components["schemas"]["UInt64Value"];
        };
        /**
         * TranscriptContent
         * @description Типизированное сообщение TranscriptContent.
         */
        TranscriptContent: {
            /**
             * Language
             * @description Код языка, возвращённый распознаванием.
             */
            language: string;
            /**
             * Segments
             * @description Сегменты в порядке аудиозаписи.
             */
            segments: components["schemas"]["TranscriptSegment"][];
            /**
             * Words
             * @description Слова; пустой список, если провайдер не выдаёт пословные таймкоды.
             */
            words: components["schemas"]["TranscriptWord"][];
            /**
             * Search Results
             * @description Результаты настроенного поиска фраз.
             */
            search_results: components["schemas"]["TranscriptSearchResult"][];
            /**
             * Has Diarization
             * @description В сегментах или словах результата есть непустые метки дикторов, включая ID 0.
             * @default false
             */
            has_diarization?: boolean;
            /**
             * Show Speakers
             * @description Отображать подписи дикторов в тексте и плеере.
             * @default false
             */
            show_speakers?: boolean;
            /**
             * Participants
             * @description Участники, достоверно связанные с физическими аудиоканалами.
             * @default []
             */
            participants?: components["schemas"]["TranscriptParticipant"][];
            /**
             * Participant Identities
             * @description Имена и ID из метаданных независимо от каналов.
             */
            participant_identities?: components["schemas"]["TranscriptParticipantIdentity"][];
        };
        /**
         * TranscriptItem
         * @description Текст расшифровки с типизированным содержимым, резюме и статистикой.
         * @example {
         *       "content": {
         *         "language": "ru",
         *         "search_results": [],
         *         "segments": [
         *           {
         *             "absolute_time_range": {
         *               "end_seconds": 2.4,
         *               "start_seconds": 0.5
         *             },
         *             "confidence": 0.96,
         *             "speaker_id": "0",
         *             "text": "Здравствуйте, уточните стоимость.",
         *             "time_range": {
         *               "end_seconds": 2.4,
         *               "start_seconds": 0.5
         *             }
         *           }
         *         ],
         *         "words": [
         *           {
         *             "absolute_time_range": {
         *               "end_seconds": 1.1,
         *               "start_seconds": 0.5
         *             },
         *             "confidence": 0.98,
         *             "speaker_id": "0",
         *             "text": "Здравствуйте,",
         *             "time_range": {
         *               "end_seconds": 1.1,
         *               "start_seconds": 0.5
         *             }
         *           }
         *         ]
         *       },
         *       "id": "550e8400-e29b-41d4-a716-446655440000",
         *       "is_annulled": false,
         *       "recording_id": "fl-550e8400-e29b-41d4-a716-446655440000",
         *       "statistics": {
         *         "characters_with_spaces": 33,
         *         "characters_without_spaces": 31,
         *         "word_count": 3
         *       },
         *       "summary": {
         *         "detail": {
         *           "key_events": [
         *             "Клиент запросил цену"
         *           ],
         *           "overview": "Клиент уточнил стоимость.",
         *           "problems": [],
         *           "topics": [
         *             "Стоимость"
         *           ]
         *         },
         *         "status": "ready",
         *         "text": "Клиент уточнил стоимость."
         *       },
         *       "transcription_run_id": "trn-550e8400-e29b-41d4-a716-446655440000"
         *     }
         */
        TranscriptItem: {
            /**
             * Id
             * @description Идентификатор текста расшифровки.
             */
            id: string;
            /**
             * Recording Id
             * @description Идентификатор аудиозаписи.
             */
            recording_id: string;
            /**
             * Transcription Run Id
             * @description Идентификатор запуска транскрибации.
             */
            transcription_run_id: string;
            /** @description Содержимое ресурса. */
            content: components["schemas"]["TranscriptContent"];
            /** @description Резюме, тип определяется схемой. */
            summary: components["schemas"]["TranscriptSummary"];
            /** @description Сводные показатели. */
            statistics: components["schemas"]["TextStatistics"];
            /**
             * Is Annulled
             * @description Текст расшифровки необратимо аннулирован.
             * @default false
             */
            is_annulled?: boolean;
        };
        /**
         * TranscriptItemResponse
         * @description Типизированное сообщение TranscriptItemResponse.
         * @example {
         *       "transcript": {
         *         "content": {
         *           "language": "ru",
         *           "search_results": [],
         *           "segments": [
         *             {
         *               "absolute_time_range": {
         *                 "end_seconds": 2.4,
         *                 "start_seconds": 0.5
         *               },
         *               "confidence": 0.96,
         *               "speaker_id": "0",
         *               "text": "Здравствуйте, уточните стоимость.",
         *               "time_range": {
         *                 "end_seconds": 2.4,
         *                 "start_seconds": 0.5
         *               }
         *             }
         *           ],
         *           "words": [
         *             {
         *               "absolute_time_range": {
         *                 "end_seconds": 1.1,
         *                 "start_seconds": 0.5
         *               },
         *               "confidence": 0.98,
         *               "speaker_id": "0",
         *               "text": "Здравствуйте,",
         *               "time_range": {
         *                 "end_seconds": 1.1,
         *                 "start_seconds": 0.5
         *               }
         *             }
         *           ]
         *         },
         *         "id": "550e8400-e29b-41d4-a716-446655440000",
         *         "recording_id": "fl-550e8400-e29b-41d4-a716-446655440000",
         *         "statistics": {
         *           "characters_with_spaces": 33,
         *           "characters_without_spaces": 31,
         *           "word_count": 3
         *         },
         *         "summary": {
         *           "detail": {
         *             "key_events": [
         *               "Клиент запросил цену"
         *             ],
         *             "overview": "Клиент уточнил стоимость.",
         *             "problems": [],
         *             "topics": [
         *               "Стоимость"
         *             ]
         *           },
         *           "status": "ready",
         *           "text": "Клиент уточнил стоимость."
         *         },
         *         "transcription_run_id": "trn-550e8400-e29b-41d4-a716-446655440000"
         *       }
         *     }
         */
        TranscriptItemResponse: {
            /** @description Типизированное представление ресурса. */
            transcript: components["schemas"]["TranscriptItem"];
        };
        /**
         * TranscriptParticipant
         * @description Именованный участник аудиозаписи.
         */
        TranscriptParticipant: {
            /**
             * Speaker
             * @description Техническая метка диктора, совпадающая с speaker_id сегментов.
             */
            speaker: string;
            /**
             * Channel
             * @description Индекс физического стереоканала с нуля.
             * @enum {integer}
             */
            channel: 0 | 1;
            /**
             * Role
             * @description Роль участника согласно настройке рабочего пространства.
             * @enum {string}
             */
            role: "employee" | "participant";
            /**
             * Name
             * @description Имя участника из метаданных.
             */
            name?: string | null;
            /**
             * External Id
             * @description Внешний идентификатор участника из метаданных.
             */
            external_id?: string | null;
            /**
             * Name Meta Key
             * @description Символьный код поля с именем.
             */
            name_meta_key?: string | null;
            /**
             * Id Meta Key
             * @description Символьный код поля с внешним идентификатором.
             */
            id_meta_key?: string | null;
            /**
             * Name Meta Value
             * @description Исходное значение поля имени для точного фильтра.
             */
            name_meta_value?: string | null;
            /**
             * Id Meta Value
             * @description Исходное значение поля идентификатора для точного фильтра.
             */
            id_meta_value?: string | null;
        };
        /**
         * TranscriptParticipantIdentity
         * @description Личность из метаданных записи независимо от физической привязки реплик.
         */
        TranscriptParticipantIdentity: {
            /**
             * Role
             * @description Роль участника согласно настройке рабочего пространства.
             * @enum {string}
             */
            role: "employee" | "participant";
            /**
             * Name
             * @description Имя участника из метаданных.
             */
            name?: string | null;
            /**
             * External Id
             * @description Внешний идентификатор участника из метаданных.
             */
            external_id?: string | null;
            /**
             * Name Meta Key
             * @description Символьный код поля с именем.
             */
            name_meta_key?: string | null;
            /**
             * Id Meta Key
             * @description Символьный код поля с внешним идентификатором.
             */
            id_meta_key?: string | null;
            /**
             * Name Meta Value
             * @description Исходное значение поля имени для точного фильтра.
             */
            name_meta_value?: string | null;
            /**
             * Id Meta Value
             * @description Исходное значение поля идентификатора для точного фильтра.
             */
            id_meta_value?: string | null;
        };
        /**
         * TranscriptSearchHit
         * @description Типизированное сообщение TranscriptSearchHit.
         */
        TranscriptSearchHit: {
            /** @description Смещения в исходном аудио, секунды. */
            time_range: components["schemas"]["TimeRange"];
            /**
             * Confidence
             * @description Уверенность поиска.
             */
            confidence: number;
            /**
             * Snippet
             * @description Фрагмент текста совпадения.
             */
            snippet: string;
        };
        /**
         * TranscriptSearchResult
         * @description Результат одного поискового запроса в аудиоканале, включая отсутствие совпадений.
         */
        TranscriptSearchResult: {
            /**
             * Query
             * @description Поисковая строка.
             */
            query: string;
            /**
             * Channel
             * @description Канал аудио или realtime-подписки; конкретный тип определяется схемой.
             */
            channel: number;
            /**
             * Hits
             * @description Совпадения поискового запроса.
             */
            hits?: components["schemas"]["TranscriptSearchHit"][];
        };
        /**
         * TranscriptSegment
         * @description Типизированное сообщение TranscriptSegment.
         * @example {
         *       "absolute_time_range": {
         *         "end_seconds": 2.4,
         *         "start_seconds": 0.5
         *       },
         *       "confidence": 0.96,
         *       "speaker_id": "0",
         *       "text": "Здравствуйте, уточните стоимость.",
         *       "time_range": {
         *         "end_seconds": 2.4,
         *         "start_seconds": 0.5
         *       }
         *     }
         */
        TranscriptSegment: {
            /**
             * Text
             * @description Текст сегмента.
             */
            text: string;
            /** @description Смещения в исходном аудио, секунды. */
            time_range: components["schemas"]["TimeRange"];
            /** @description Абсолютные смещения в исходном аудио после нарезки на части. */
            absolute_time_range: components["schemas"]["TimeRange"];
            /**
             * Speaker Id
             * @description Идентификатор говорящего, без предположения о его личности.
             */
            speaker_id?: string;
            /**
             * Confidence
             * @description Оценка уверенности провайдера; отсутствие не равно нулю.
             */
            confidence?: number;
        };
        /**
         * TranscriptSummary
         * @description Типизированное сообщение TranscriptSummary.
         */
        TranscriptSummary: {
            /**
             * Status
             * @description Состояние независимой генерации резюме.
             * @enum {string}
             */
            status: "none" | "processing" | "ready" | "failed";
            /**
             * Text
             * @description Краткое резюме; отсутствует до получения результата.
             */
            text?: string;
            /** @description Структурированное резюме; отсутствует до получения результата. */
            detail?: components["schemas"]["SummaryDetail"];
        };
        /**
         * TranscriptWord
         * @description Типизированное сообщение TranscriptWord.
         * @example {
         *       "absolute_time_range": {
         *         "end_seconds": 1.1,
         *         "start_seconds": 0.5
         *       },
         *       "confidence": 0.98,
         *       "speaker_id": "0",
         *       "text": "Здравствуйте,",
         *       "time_range": {
         *         "end_seconds": 1.1,
         *         "start_seconds": 0.5
         *       }
         *     }
         */
        TranscriptWord: {
            /**
             * Text
             * @description Слово с пунктуацией, если её возвращает провайдер.
             */
            text: string;
            /** @description Смещения в исходном аудио, секунды. */
            time_range: components["schemas"]["TimeRange"];
            /** @description Абсолютные смещения в исходном аудио после нарезки на части. */
            absolute_time_range: components["schemas"]["TimeRange"];
            /**
             * Speaker Id
             * @description Идентификатор говорящего, без предположения о его личности.
             */
            speaker_id?: string;
            /**
             * Confidence
             * @description Оценка уверенности провайдера; отсутствие не равно нулю.
             */
            confidence?: number;
        };
        /**
         * TranscriptionRunCreate
         * @description Запрос запуска транскрибации.
         */
        TranscriptionRunCreate: {
            /**
             * Transcription Scenario Id
             * @description Идентификатор сценария распознавания.
             */
            transcription_scenario_id: string;
        };
        /**
         * TranscriptionRunItem
         * @description Публичное представление запуска транскрибации.
         */
        TranscriptionRunItem: {
            /**
             * Id
             * @description Идентификатор ресурса; существующие префиксы и формат сохраняются.
             */
            id: string;
            /** @description Источник данных */
            source: components["schemas"]["TranscriptionRunItemSource"];
            /** @description Параметры выполнения */
            execution: components["schemas"]["TranscriptionRunItemExecution"];
            /** @description Повторы обработки */
            retry?: components["schemas"]["TranscriptionRunItemRetry"];
            /** @description Сведения об ошибке */
            error?: components["schemas"]["TranscriptionRunItemError"];
            /** @description Выбранная модель */
            model: components["schemas"]["TranscriptionRunItemModel"];
            /** @description Результат выполнения */
            result?: components["schemas"]["TranscriptionRunItemResult"];
            /** @description Сводные показатели */
            statistics?: components["schemas"]["TranscriptionRunItemStatistics"];
            /** @description Финансовые сведения */
            billing: components["schemas"]["TranscriptionRunItemBilling"];
            /**
             * Result Reason
             * @description Причина завершения без текста. No speech означает отсутствие обнаруженной речи.
             * @constant
             */
            result_reason?: "no_speech";
            /** @description Длительности и доля исключённых участков по завершённым запускам. */
            audio_optimization?: components["schemas"]["AudioOptimization"];
            /**
             * Trim Non Speech
             * @description Удаление участков без речи было включено для этого запуска.
             * @default false
             */
            trim_non_speech?: boolean;
            /** @description Сохранённые параметры удаления участков без речи этого запуска; null, если они недоступны или удаление выключено. */
            vad_settings?: components["schemas"]["VADSettings"] | null;
        };
        /**
         * TranscriptionRunItemBilling
         * @description Сохранённая стоимость транскрибации до скидок.
         */
        TranscriptionRunItemBilling: {
            /**
             * Cost
             * @description Полная сохранённая стоимость STT в рублях до скидок и грантов, без отдельного LLM-резюме. Поле доступно владельцам и администраторам Workspace, а также API-ключам.
             */
            cost?: string;
        };
        /**
         * TranscriptionRunItemError
         * @description Сведения об ошибке для TranscriptionRunItem.
         */
        TranscriptionRunItemError: {
            /**
             * Code
             * @description Стабильный доменный код ошибки.
             */
            code?: string;
            /**
             * Message
             * @description Безопасное пояснение ошибки.
             */
            message?: string;
            /**
             * Reason
             * @description Безопасная категория причины ошибки транскрибации; старые ошибки могут её не иметь.
             * @enum {string}
             */
            reason?: "timeout" | "service_unavailable" | "rate_limited" | "invalid_audio" | "access_denied" | "invalid_response" | "unknown";
        };
        /**
         * TranscriptionRunItemExecution
         * @description Параметры выполнения для TranscriptionRunItem.
         */
        TranscriptionRunItemExecution: {
            /**
             * Job Id
             * @description Идентификатор пакетного выполнения.
             */
            job_id?: string;
            /**
             * Status
             * @description Состояние ресурса.
             * @enum {string}
             */
            status: "queued" | "processing" | "completed" | "failed" | "cancelled";
            /** @description Дата создания. */
            created_at: components["schemas"]["Timestamp"];
            /** @description Начало выполнения. */
            started_at?: components["schemas"]["Timestamp"];
            /** @description Дата окончания выполнения. */
            finished_at?: components["schemas"]["Timestamp"];
            /** @description Дата ошибки обработки. */
            failed_at?: components["schemas"]["Timestamp"];
            /** @description Дата отмены. */
            cancelled_at?: components["schemas"]["Timestamp"];
            /**
             * Cancelled By
             * @description Идентификатор отменившего пользователя.
             */
            cancelled_by?: string;
            /**
             * Worker
             * @description Безопасный технический идентификатор обработчика.
             */
            worker?: string;
        };
        /**
         * TranscriptionRunItemModel
         * @description Выбранная модель для TranscriptionRunItem.
         */
        TranscriptionRunItemModel: {
            /**
             * Transcription Scenario Id
             * @description Идентификатор сценария распознавания.
             */
            transcription_scenario_id: string;
            /**
             * Scenario Name
             * @description Название сценария.
             */
            scenario_name?: string;
            /**
             * Display Name
             * @description Модель либо фильтр моделей согласно типу поля.
             */
            display_name?: string;
        };
        /**
         * TranscriptionRunItemResponse
         * @description Типизированное сообщение TranscriptionRunItemResponse.
         */
        TranscriptionRunItemResponse: {
            /** @description Типизированное представление ресурса. */
            run: components["schemas"]["TranscriptionRunItem"];
        };
        /**
         * TranscriptionRunItemResult
         * @description Результат выполнения для TranscriptionRunItem.
         */
        TranscriptionRunItemResult: {
            /**
             * Summary Status
             * @description Состояние генерации резюме.
             * @default none
             */
            summary_status?: string;
            /**
             * Has Summary
             * @description Резюме уже сформировано.
             * @default false
             */
            has_summary?: boolean;
            /**
             * Has Diarization
             * @description В сегментах или словах результата есть непустые метки дикторов, включая ID 0.
             * @default false
             */
            has_diarization?: boolean;
            /**
             * Is Annulled
             * @description Транскрибация необратимо аннулирована, включая неудачный запуск без текста.
             * @default false
             */
            is_annulled?: boolean;
        };
        /**
         * TranscriptionRunItemRetry
         * @description Повторы обработки для TranscriptionRunItem.
         */
        TranscriptionRunItemRetry: {
            /**
             * Retry Of Id
             * @description Исходный запуск при повторе.
             */
            retry_of_id?: string;
            /**
             * Retry Count
             * @description Количество ручных повторов.
             * @default 0
             */
            retry_count?: number;
            /**
             * Attempt Count
             * @description Число выполненных попыток.
             * @default 0
             */
            attempt_count?: number;
            /**
             * Max Attempts
             * @description Предельное число попыток.
             * @default 1
             */
            max_attempts?: number;
            /** @description Следующая попытка. */
            next_attempt_at?: components["schemas"]["Timestamp"];
            /**
             * Retryable
             * @description Разрешён ручной повтор ошибки, включая provider_result_unknown, если исходный файл доступен и преемник ещё не создан.
             * @default false
             */
            retryable?: boolean;
        };
        /**
         * TranscriptionRunItemSource
         * @description Источник данных для TranscriptionRunItem.
         */
        TranscriptionRunItemSource: {
            /**
             * Recording Id
             * @description Идентификатор аудиозаписи.
             */
            recording_id: string;
            /**
             * Filename
             * @description Имя файла.
             */
            filename?: string;
            /**
             * Duration Seconds
             * @description Длительность, секунды.
             */
            duration_seconds?: number;
            /** @description Пользовательские либо доменные метаданные; известный системный контракт не скрывается здесь. */
            metadata?: components["schemas"]["JsonObject-Output"];
            /**
             * Origin
             * @description Источник записи.
             */
            origin?: string;
            /** @description Фактическая дата и время исходной записи; поле отсутствует, если дата не задана. */
            recorded_at?: components["schemas"]["Timestamp"];
            /**
             * Download Url
             * @description Защищённая ссылка на исходное аудио; отсутствует для удалённого или недоступного файла.
             */
            download_url?: string;
            /**
             * Recording Status
             * @description Состояние исходного файла, включая deleted.
             */
            recording_status?: string;
        };
        /**
         * TranscriptionRunItemStatistics
         * @description Сводные показатели для TranscriptionRunItem.
         */
        TranscriptionRunItemStatistics: {
            /**
             * Word Count
             * @description Количество слов.
             * @default 0
             */
            word_count?: number;
            /**
             * Characters With Spaces
             * @description Символы с пробелами.
             * @default 0
             */
            characters_with_spaces?: number;
            /**
             * Characters Without Spaces
             * @description Символы без пробелов.
             * @default 0
             */
            characters_without_spaces?: number;
            /**
             * Analyses Count
             * @description Число успешно завершённых нетестовых анализов конкретной транскрибации.
             * @default 0
             */
            analyses_count?: number;
        };
        /**
         * TranscriptionRunList
         * @description Страница запусков с общим количеством и распределением статусов.
         */
        TranscriptionRunList: {
            /**
             * Runs
             * @description Число запусков.
             */
            runs: components["schemas"]["TranscriptionRunItem"][];
            /** @description Метаданные страницы. */
            pagination: components["schemas"]["Pagination"];
            /** @description Сводные показатели. */
            statistics: components["schemas"]["RunStatistics"];
        };
        /**
         * TranscriptionScenarioExecutionCreate
         * @description Запрос пакетного запуска сценария транскрибации.
         */
        TranscriptionScenarioExecutionCreate: {
            /**
             * Recording Ids
             * @description Явно выбранные записи; отсутствие означает отбор по сценарию.
             */
            recording_ids?: string[];
            /**
             * Idempotency Key
             * @description Ключ повторяемой операции в прежней области уникальности; повтор не создаёт новое выполнение.
             */
            idempotency_key?: string;
        };
        /**
         * TranscriptionScenarioExecutionItem
         * @description Агрегированный результат пакетного запуска сценария.
         */
        TranscriptionScenarioExecutionItem: {
            /**
             * Id
             * @description Идентификатор ресурса; существующие префиксы и формат сохраняются.
             */
            id: string;
            /**
             * Scenario Id
             * @description Идентификатор сценария.
             */
            scenario_id: string;
            /**
             * Scenario Type
             * @description Домен сценария.
             */
            scenario_type: string;
            /**
             * Trigger Type
             * @description Способ запуска сценария.
             * @enum {string}
             */
            trigger_type: "manual" | "auto" | "scheduled";
            /** @description Параметры выполнения */
            execution: components["schemas"]["TranscriptionScenarioExecutionItemExecution"];
            /** @description Сводные показатели */
            statistics: components["schemas"]["TranscriptionScenarioExecutionItemStatistics"];
            /** @description Длительности и доля исключённых участков по завершённым запускам. */
            audio_optimization?: components["schemas"]["AudioOptimization"];
        };
        /**
         * TranscriptionScenarioExecutionItemExecution
         * @description Параметры выполнения для app__transcription__schemas__ScenarioExecutionItem.
         */
        TranscriptionScenarioExecutionItemExecution: {
            /**
             * Status
             * @description Состояние ресурса.
             */
            status: string;
            /** @description Дата создания. */
            created_at: components["schemas"]["Timestamp"];
            /** @description Начало выполнения. */
            started_at?: components["schemas"]["Timestamp"];
            /** @description Дата окончания выполнения. */
            finished_at?: components["schemas"]["Timestamp"];
            /**
             * Preparation Status
             * @description Этап подготовки пакета: ожидание, отбор и создание задач, завершение либо ошибка.
             * @default completed
             * @enum {string}
             */
            preparation_status?: "pending" | "preparing" | "completed" | "failed";
            /**
             * Preparation Error Code
             * @description Безопасный код ошибки подготовки пакета.
             */
            preparation_error_code?: string;
        };
        /**
         * TranscriptionScenarioExecutionItemResponse
         * @description Типизированное сообщение app__transcription__schemas__ScenarioExecutionItemResponse.
         */
        TranscriptionScenarioExecutionItemResponse: {
            /** @description Состояние выполнения. */
            execution: components["schemas"]["TranscriptionScenarioExecutionItem"];
        };
        /**
         * TranscriptionScenarioExecutionItemStatistics
         * @description Сводные показатели для app__transcription__schemas__ScenarioExecutionItem.
         */
        TranscriptionScenarioExecutionItemStatistics: {
            /**
             * Total Count
             * @description Количество элементов выборки.
             */
            total_count: number;
            /**
             * Queued Count
             * @description Число элементов в очереди.
             */
            queued_count: number;
            /**
             * Processing Count
             * @description Число элементов в обработке.
             */
            processing_count: number;
            /**
             * Completed Count
             * @description Количество успешно завершённых элементов.
             */
            completed_count: number;
            /**
             * Failed Count
             * @description Число ошибочных элементов.
             */
            failed_count: number;
            /**
             * Duration Seconds
             * @description Длительность, секунды.
             */
            duration_seconds: number;
            /**
             * Processed Duration Seconds
             * @description Обработанная длительность, секунды.
             */
            processed_duration_seconds?: number;
            /**
             * Preparation Total Count
             * @description Размер снимка файлов; поле отсутствует до завершения отбора.
             */
            preparation_total_count?: number;
            /**
             * Preparation Processed Count
             * @description Число проверенных файлов снимка, включая пропущенные.
             * @default 0
             */
            preparation_processed_count?: number;
            /**
             * Preparation Skipped Count
             * @description Число файлов, ставших недоступными для запуска во время подготовки.
             * @default 0
             */
            preparation_skipped_count?: number;
        };
        /**
         * TranscriptionScenarioExecutionList
         * @description Возвращает страницу истории пакетных запусков.
         */
        TranscriptionScenarioExecutionList: {
            /**
             * Executions
             * @description Типизированная коллекция результатов соответствующего домена.
             */
            executions: components["schemas"]["TranscriptionScenarioExecutionItem"][];
            /** @description Метаданные страницы. */
            pagination: components["schemas"]["Pagination"];
        };
        /**
         * TranscriptionScenarioItem
         * @description Публичное представление сценария транскрибации.
         */
        TranscriptionScenarioItem: {
            /**
             * Id
             * @description Идентификатор ресурса; существующие префиксы и формат сохраняются.
             */
            id: string;
            /**
             * Name
             * @description Название.
             */
            name: string;
            /**
             * Description
             * @description Описание.
             */
            description?: string;
            /**
             * Status
             * @description Состояние ресурса.
             */
            status: string;
            /**
             * Active
             * @description Активность.
             */
            active: boolean;
            /** @description Настройки распознавания */
            recognition: components["schemas"]["TranscriptionScenarioItemRecognition"];
            /** @description Настройки формирования резюме */
            summary_generation: components["schemas"]["TranscriptionScenarioItemSummaryGeneration"];
            /** @description Условия запуска */
            trigger: components["schemas"]["TranscriptionScenarioItemTrigger"];
            /** @description Сведения о создании и изменении */
            audit: components["schemas"]["TranscriptionScenarioItemAudit"];
            /** @description Сводные показатели */
            statistics: components["schemas"]["TranscriptionScenarioItemStatistics"];
            /**
             * Trim Non Speech
             * @description Сокращать участки без речи перед отправкой в STT.
             * @default false
             */
            trim_non_speech?: boolean;
            /** @description Параметры детектора и вырезания промежутков. Пропущенные поля получают значения по умолчанию. */
            vad_settings?: components["schemas"]["VADSettings"];
            /** @description Длительности и доля исключённых участков по завершённым запускам. */
            audio_optimization?: components["schemas"]["AudioOptimization"];
        };
        /**
         * TranscriptionScenarioItemAudit
         * @description Сведения о создании и изменении для TranscriptionScenarioItem.
         */
        TranscriptionScenarioItemAudit: {
            /**
             * Created By
             * @description Автор создания.
             */
            created_by?: string;
            /**
             * Cloned From Id
             * @description Исходный сценарий клонирования.
             */
            cloned_from_id?: string;
            /** @description Дата создания. */
            created_at: components["schemas"]["Timestamp"];
            /** @description Дата последнего изменения. */
            updated_at: components["schemas"]["Timestamp"];
        };
        /**
         * TranscriptionScenarioItemRecognition
         * @description Настройки распознавания для TranscriptionScenarioItem.
         */
        TranscriptionScenarioItemRecognition: {
            /**
             * Provider
             * @description Код провайдера.
             */
            provider: string;
            /**
             * Model Id
             * @description Идентификатор модели.
             */
            model_id: string;
            /**
             * Stt Model Id
             * @description Идентификатор STT-модели.
             */
            stt_model_id: string;
            /** @description Настройки модели. Таймаут не является настройкой сценария: STT всегда 1200 секунд, LLM всегда 120 секунд; timeout_seconds и прежние алиасы запрещены. */
            settings: components["schemas"]["RecognitionSettings"];
            /** @description Дополнительные настройки выбранного провайдера. Таймаут не является настройкой сценария: STT всегда 1200 секунд, LLM всегда 120 секунд; timeout_seconds и прежние алиасы запрещены. */
            advanced_settings: components["schemas"]["ProviderOptions"];
        };
        /**
         * TranscriptionScenarioItemResponse
         * @description Типизированное сообщение TranscriptionScenarioItemResponse.
         */
        TranscriptionScenarioItemResponse: {
            /** @description Отбор по сценариям. */
            scenario: components["schemas"]["TranscriptionScenarioItem"];
        };
        /**
         * TranscriptionScenarioItemStatistics
         * @description Сводные показатели для TranscriptionScenarioItem.
         */
        TranscriptionScenarioItemStatistics: {
            /**
             * Runs
             * @description Число запусков.
             */
            runs: number;
            /**
             * Success Runs
             * @description Успешные запуски.
             */
            success_runs: number;
            /**
             * Failed Runs
             * @description Число неуспешных запусков.
             */
            failed_runs: number;
            /** @description Последний запуск. */
            last_run_at?: components["schemas"]["Timestamp"];
        };
        /**
         * TranscriptionScenarioItemSummaryGeneration
         * @description Настройки формирования резюме для TranscriptionScenarioItem.
         */
        TranscriptionScenarioItemSummaryGeneration: {
            /**
             * Enabled
             * @description Генерация резюме включена.
             */
            enabled: boolean;
            /**
             * Llm Model Id
             * @description LLM-модель резюме.
             */
            llm_model_id?: string;
            /** @description Настройки LLM резюме. Таймаут не является настройкой сценария: STT всегда 1200 секунд, LLM всегда 120 секунд; timeout_seconds и прежние алиасы запрещены. */
            model_settings?: components["schemas"]["ModelSettings"];
            /** @description Дополнительные настройки LLM резюме. Таймаут не является настройкой сценария: STT всегда 1200 секунд, LLM всегда 120 секунд; timeout_seconds и прежние алиасы запрещены. */
            advanced_settings?: components["schemas"]["ProviderOptions"];
        };
        /**
         * TranscriptionScenarioItemTrigger
         * @description Условия запуска для TranscriptionScenarioItem.
         */
        TranscriptionScenarioItemTrigger: {
            /**
             * Trigger Type
             * @description Способ запуска сценария.
             * @enum {string}
             */
            trigger_type: "manual" | "auto" | "scheduled";
            /** @description Расписание, формат определяется схемой. */
            schedule?: components["schemas"]["ScenarioSchedule"];
            /** @description Условия отбора аудиозаписей. */
            file_filter: components["schemas"]["RecordingFilter"];
        };
        /**
         * TranscriptionScenarioList
         * @description Возвращает страницу сценариев транскрибации с общим количеством.
         */
        TranscriptionScenarioList: {
            /**
             * Scenarios
             * @description Типизированная коллекция результатов соответствующего домена.
             */
            scenarios: components["schemas"]["TranscriptionScenarioItem"][];
            /** @description Метаданные страницы. */
            pagination: components["schemas"]["Pagination"];
        };
        /**
         * UInt64Value
         * @description Неотрицательный uint64 в десятичной строке без потери точности JavaScript.
         * @example 8421120
         */
        UInt64Value: string;
        /**
         * VADSettings
         * @description Настройки поиска речи и сокращения пауз перед транскрибацией.
         */
        VADSettings: {
            /**
             * Threshold
             * @description Вероятность, с которой Silero отмечает начало речи.
             * @default 0.5
             */
            threshold?: number;
            /**
             * Neg Threshold
             * @description Порог окончания речи. Null вычисляет его автоматически из threshold.
             */
            neg_threshold?: number | null;
            /**
             * Sampling Rate
             * @description Частота анализа в герцах.
             * @default 16000
             * @enum {integer}
             */
            sampling_rate?: 8000 | 16000;
            /**
             * Min Speech Duration Ms
             * @description Минимальная длительность речевого участка в миллисекундах.
             * @default 150
             */
            min_speech_duration_ms?: number;
            /**
             * Min Silence Duration Ms
             * @description Длительность паузы для завершения речевого участка в миллисекундах.
             * @default 100
             */
            min_silence_duration_ms?: number;
            /**
             * Speech Pad Ms
             * @description Запас аудио с каждой стороны речи в миллисекундах.
             * @default 500
             */
            speech_pad_ms?: number;
            /**
             * Max Speech Duration S
             * @description Предельная длительность речевого участка в секундах. Null снимает ограничение.
             */
            max_speech_duration_s?: number | null;
            /**
             * Min Silence At Max Speech
             * @description Минимальная пауза для разбиения длинного участка в миллисекундах.
             * @default 98
             */
            min_silence_at_max_speech?: number;
            /**
             * Use Max Poss Sil At Max Speech
             * @description Выбирать самую длинную подходящую паузу при разбиении.
             * @default true
             */
            use_max_poss_sil_at_max_speech?: boolean;
            /**
             * Min Trim Gap Ms
             * @description Минимальная длина вырезаемого промежутка в миллисекундах.
             * @default 1500
             */
            min_trim_gap_ms?: number;
        };
        /**
         * WorkspaceBalance
         * @description Типизированное сообщение WorkspaceBalance.
         */
        WorkspaceBalance: {
            /** @description Точная сумма. */
            amount?: components["schemas"]["DecimalValue"];
            /** @description Зарезервированная точная сумма. */
            reserved_amount?: components["schemas"]["DecimalValue"];
            /** @description Доступная сумма после резервирования. */
            available_amount?: components["schemas"]["DecimalValue"];
            /**
             * Currency
             * @description Валюта счёта.
             */
            currency?: string;
        };
        /**
         * WorkspaceItem
         * @description DTO workspace в списке доступных контуров.
         */
        WorkspaceItem: {
            /**
             * Id
             * @description Идентификатор ресурса; существующие префиксы и формат сохраняются.
             */
            id: string;
            /**
             * Name
             * @description Название.
             */
            name: string;
            /**
             * Description
             * @description Описание.
             */
            description?: string;
            /**
             * Avatar Url
             * @description Версионный путь к аватару рабочего пространства с проверкой доступа.
             */
            avatar_url?: string;
            /**
             * Subscriber Id
             * @description Идентификатор финансовой организации (абонента).
             */
            subscriber_id?: string;
            /** @description Права и доступность */
            access: components["schemas"]["WorkspaceItemAccess"];
            /** @description Сведения о создании и изменении */
            audit: components["schemas"]["WorkspaceItemAudit"];
            /**
             * Employee Channel
             * @description Физический аудиоканал сотрудника: 0 — левый, 1 — правый.
             */
            employee_channel?: number;
        };
        /**
         * WorkspaceItemAccess
         * @description Права и доступность для WorkspaceItem.
         */
        WorkspaceItemAccess: {
            /**
             * Role
             * @description Роль участника в указанном контексте.
             */
            role: string;
            /**
             * Is Default
             * @description Ресурс выбран по умолчанию.
             */
            is_default: boolean;
            /**
             * Can View Finances
             * @description Разрешён просмотр финансов.
             * @default false
             */
            can_view_finances?: boolean;
        };
        /**
         * WorkspaceItemAudit
         * @description Сведения о создании и изменении для WorkspaceItem.
         */
        WorkspaceItemAudit: {
            /** @description Дата создания. */
            created_at: components["schemas"]["Timestamp"];
        };
        /**
         * WorkspaceList
         * @description Список workspace текущего пользователя.
         */
        WorkspaceList: {
            /**
             * Workspaces
             * @description Типизированная коллекция результатов соответствующего домена.
             */
            workspaces: components["schemas"]["WorkspaceItem"][];
        };
        /**
         * WorkspaceOverview
         * @description Агрегированный обзор workspace.
         */
        WorkspaceOverview: {
            /**
             * Workspace Id
             * @description Идентификатор Workspace; обязательна проверка доступа.
             */
            workspace_id: string;
            /**
             * Status
             * @description Состояние ресурса.
             */
            status: string;
            /** @description Финансовые сведения */
            billing: components["schemas"]["WorkspaceOverviewBilling"];
            /** @description Сводные показатели */
            statistics: components["schemas"]["WorkspaceOverviewStatistics"];
        };
        /**
         * WorkspaceOverviewBilling
         * @description Финансовые сведения для WorkspaceOverview.
         */
        WorkspaceOverviewBilling: {
            /** @description Точный баланс счёта. */
            balance: components["schemas"]["WorkspaceBalance"];
            plan: components["schemas"]["WorkspaceOverviewPlan"];
            /**
             * Current Period Cost
             * @description Точные расходы текущего периода.
             */
            current_period_cost?: string;
        };
        /**
         * WorkspaceOverviewPlan
         * @description Тариф и период текущего обзора Workspace.
         */
        WorkspaceOverviewPlan: {
            /**
             * Name
             * @description Название текущего тарифа.
             */
            name: string;
            /**
             * Retention Days
             * @description Срок хранения, дни.
             */
            retention_days?: number;
            /**
             * Retention Hours
             * @description Срок хранения, часы.
             */
            retention_hours?: number;
            /**
             * Is Public
             * @description Публичный тариф.
             */
            is_public: boolean;
            /**
             * Period Start
             * Format: date
             * @description Начальная дата текущего периода.
             */
            period_start: string;
            /**
             * Period End
             * Format: date
             * @description Текущая дата периода по Москве.
             */
            period_end: string;
        };
        /**
         * WorkspaceOverviewStatistics
         * @description Сводные показатели для WorkspaceOverview.
         */
        WorkspaceOverviewStatistics: {
            /** @description Объём хранения, байты. */
            storage_bytes?: components["schemas"]["UInt64Value"];
            /**
             * Transcription Seconds
             * @description Обработанная длительность, секунды.
             * @default 0
             */
            transcription_seconds?: number;
            /**
             * Completed Transcriptions Count
             * @description Число завершённых транскрибаций.
             * @default 0
             */
            completed_transcriptions_count?: number;
            /**
             * Files Count
             * @description Число исходников.
             */
            files_count: number;
            /**
             * Processing Count
             * @description Число элементов в обработке.
             */
            processing_count: number;
        };
        /**
         * JsonValue
         * @description Любое конечное JSON-значение. Только для документированных точек расширения; protobuf Value.
         * @example value_1
         * @example {
         *       "field_1": [
         *         "value_2"
         *       ],
         *       "field_2": 123,
         *       "field_3": false
         *     }
         */
        JsonValue: JsonValue;
        /**
         * UploadRecordingForm
         * @description Типизированное сообщение UploadRecordingForm.
         */
        UploadRecordingForm: {
            /**
             * Format: binary
             * @description Аудиофайл; бинарная часть multipart, для gRPC — bytes или поток.
             */
            file: string;
            /** @description Описание записи. Максимум 1 048 576 байт в UTF-8. */
            description?: string;
            /** @description Ключи верхнего уровня metadata: от 1 до 64 символов, только строчные a-z, цифры 0-9 и _. Проверяется полная исходная строка без нормализации; цифра и _ допустимы в начале. Значения и ключи вложенных объектов этим правилом не ограничены. Неподходящий ключ возвращает 422 до сохранения и постановки задачи. Значения новых полей и измененные значения проверяются по типу, настроенному администратором Workspace. text (также необъявленное поле): любое JSON-значение; строка верхнего уровня максимум 8192 Unicode-символов, включая пробелы, переносы строк и табуляцию. integer: JSON-целое число; number и currency: конечное JSON-число (целое или дробное); отрицательные числа допустимы. boolean: только true или false. date: строка даты или даты и времени ISO 8601, часовой пояс необязателен. url: абсолютный HTTP(S) URL с именем хоста, без пробельных символов. employee_name и participant_name: непустая строка. employee_id и participant_id: непустая строка или целое число, в том числе отрицательное. Для типов кроме text значение null недопустимо; преобразование строк в числа/boolean не выполняется. Ошибка типа: 422 validation_error с error.details.field (символьный код) и field_type; ошибка длины text: 422 с error.details.field, code и max_length=8192. Значение в ошибку не передается. Если поле удаляется из каталога, запрос с этим кодом получает 409 до завершения удаления. */
            metadata?: components["schemas"]["JsonObject"];
            /**
             * Format: int32
             * @description Срок хранения, дни; минимум 1.
             */
            retention_days?: number;
            /** @description Фактическое начало записи, ISO 8601 с часовым поясом. */
            recorded_at?: components["schemas"]["Timestamp"];
            /**
             * @description Проверять SHA-256 среди неудалённых исходников текущего Workspace. false разрешает повторную загрузку.
             * @default true
             */
            check_duplicates?: boolean;
        };
        /**
         * JsonObject
         * @description Произвольный JSON-объект, protobuf Struct. Ключи определяет интеграция, а не API.
         * @example {
         *       "field_1": "value_1",
         *       "field_2": "value_2",
         *       "field_3": [
         *         "value_3"
         *       ]
         *     }
         */
        JsonObject: {
            [key: string]: components["schemas"]["JsonValue"];
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    listWorkspaces: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkspaceList"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    getWorkspaceOverview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkspaceOverview"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    listRecordings: {
        parameters: {
            query?: {
                page_size?: number;
                offset?: number;
                uploaded_from?: components["schemas"]["DateBoundary"];
                uploaded_to?: components["schemas"]["DateBoundary"];
                /** @description Граница фактической даты записи; ISO 8601 с часовым поясом или дата в UTC. */
                recorded_from?: components["schemas"]["DateBoundary"];
                /** @description Граница фактической даты записи; ISO 8601 с часовым поясом или дата в UTC. */
                recorded_to?: components["schemas"]["DateBoundary"];
                status?: string[];
                source?: string[];
                search?: string;
                file_id?: string;
                duration_from?: number;
                duration_to?: number;
                size_from?: number;
                size_to?: number;
                silence_ratio_from?: number;
                silence_ratio_to?: number;
                /** @description Средняя громкость, LUFS; включительная нижняя граница. */
                average_loudness_from?: number;
                /** @description Средняя громкость, LUFS; включительная верхняя граница. */
                average_loudness_to?: number;
                /** @description Пиковый уровень, dBFS; включительная нижняя граница. */
                peak_from?: number;
                /** @description Пиковый уровень, dBFS; включительная верхняя граница. */
                peak_to?: number;
                /** @description Битрейт, кбит/с; включительная нижняя граница. */
                bitrate_from?: number;
                /** @description Битрейт, кбит/с; включительная верхняя граница. */
                bitrate_to?: number;
                /** @description Клиппинг: есть, нет или нет данных. */
                clipping?: "yes" | "no" | "unknown";
                /** @description Каналы: моно, стерео, три и более или нет данных; повторяемый параметр. */
                channels?: ("1" | "2" | "3+" | "unknown")[];
                /** @description Метрики без данных; повторяемый параметр. Исключает диапазон той же метрики. */
                audio_missing?: ("average_loudness" | "peak" | "silence" | "bitrate")[];
                /** @description Результат неаннулированного запуска транскрибации записи. no_speech — речь не обнаружена. */
                transcription_status?: ("queued" | "processing" | "completed" | "no_speech" | "failed" | "cancelled")[];
                /** @description Нижняя включительная граница количества транскрибаций. Отсутствие параметра снимает ограничение. */
                transcriptions_count_from?: number;
                /** @description Верхняя исключительная граница количества транскрибаций (строго меньше). Отсутствие параметра снимает ограничение. */
                transcriptions_count_to?: number;
                /** @description Нижняя включительная граница количества успешных нетестовых анализов. Отсутствие параметра снимает ограничение. */
                analyses_count_from?: number;
                /** @description Верхняя исключительная граница количества успешных нетестовых анализов (строго меньше). Отсутствие параметра снимает ограничение. */
                analyses_count_to?: number;
                /** @description Поле сортировки; recordedAt — дата и время исходной записи, пустые значения всегда в конце. */
                sort_by?: string;
                sort_direction?: string;
                /** @description URL-encoded JSON-массив; RFC 3986 encoding выполняет HTTP-клиент. В RPC — repeated MetadataFilter. */
                metadata_filters?: string;
                metadata_logic?: "and" | "or";
                /** @description URL-encoded JSON-дерево И/ИЛИ. Не совмещается с непустым metadata_filters или metadata.*; metadata_logic применяется только к плоскому формату. */
                metadata_group?: string;
                /** @description По умолчанию исключает аннулированные записи. */
                annulment_status?: "not_annulled" | "annulled" | "all";
                only_without_transcription?: boolean;
            };
            header?: never;
            path: {
                workspace_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "recordings": [
                     *         {
                     *           "id": "fl-550e8400-e29b-41d4-a716-446655440000",
                     *           "source": "API",
                     *           "metadata": {
                     *             "branch_id": "BR-102",
                     *             "employee_name": "Иван Петров",
                     *             "tags": [
                     *               "входящий"
                     *             ]
                     *           },
                     *           "file": {
                     *             "filename": "call-7781.mp3",
                     *             "mime_type": "audio/mpeg",
                     *             "size_bytes": "8421120",
                     *             "checksum": "64d0f3027c7d2e51b3d0f1e74db735f6b4fe75bc3508599d24861f151b0ca0fe",
                     *             "checksum_algorithm": "sha256",
                     *             "download_url": "/v1/workspaces/ws-550e8400-e29b-41d4-a716-446655440000/recordings/fl-550e8400-e29b-41d4-a716-446655440000/download"
                     *           },
                     *           "audio": {
                     *             "duration_seconds": 300,
                     *             "recorded_at": "2026-09-30T09:55:00Z",
                     *             "technical": {
                     *               "container_format": "MP3",
                     *               "codec": "mp3",
                     *               "bitrate_kbps": 128,
                     *               "sample_rate_hz": 44100,
                     *               "channels": 1,
                     *               "channel_layout": "mono",
                     *               "duration_seconds": 300.12,
                     *               "quality": {
                     *                 "silence_seconds": 3.42,
                     *                 "peak_dbfs": -1.2,
                     *                 "has_clipping": false,
                     *                 "clipped_samples_ratio": 0,
                     *                 "average_loudness_lufs": -18.5
                     *               },
                     *               "tags": {
                     *                 "title": "Звонок клиента"
                     *               }
                     *             }
                     *           },
                     *           "storage": {
                     *             "uploaded_at": "2026-09-30T10:00:00Z",
                     *             "retention_hours": 720,
                     *             "retention_expires_at": "2026-10-30T10:00:00Z"
                     *           },
                     *           "processing": {
                     *             "status": "completed",
                     *             "started_at": "2026-09-30T10:00:01Z",
                     *             "finished_at": "2026-09-30T10:00:05Z"
                     *           },
                     *           "statistics": {
                     *             "transcriptions_count": 1,
                     *             "analyses_count": 0
                     *           }
                     *         }
                     *       ],
                     *       "pagination": {
                     *         "page_size": 50,
                     *         "offset": 0,
                     *         "total_count": 1
                     *       },
                     *       "statistics": {
                     *         "total_count": "1",
                     *         "total_size_bytes": "8421120",
                     *         "total_duration_seconds": 300,
                     *         "status_counts": {
                     *           "completed": 1
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["RecordingList"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    uploadRecording: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["UploadRecordingForm"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "recording": {
                     *         "id": "fl-550e8400-e29b-41d4-a716-446655440000",
                     *         "source": "API",
                     *         "metadata": {
                     *           "branch_id": "BR-102",
                     *           "employee_name": "Иван Петров",
                     *           "tags": [
                     *             "входящий"
                     *           ]
                     *         },
                     *         "file": {
                     *           "filename": "call-7781.mp3",
                     *           "mime_type": "audio/mpeg",
                     *           "size_bytes": "8421120",
                     *           "checksum": "64d0f3027c7d2e51b3d0f1e74db735f6b4fe75bc3508599d24861f151b0ca0fe",
                     *           "checksum_algorithm": "sha256",
                     *           "download_url": "/v1/workspaces/ws-550e8400-e29b-41d4-a716-446655440000/recordings/fl-550e8400-e29b-41d4-a716-446655440000/download"
                     *         },
                     *         "audio": {
                     *           "duration_seconds": 300,
                     *           "recorded_at": "2026-09-30T09:55:00Z",
                     *           "technical": {
                     *             "container_format": "MP3",
                     *             "codec": "mp3",
                     *             "bitrate_kbps": 128,
                     *             "sample_rate_hz": 44100,
                     *             "channels": 1,
                     *             "channel_layout": "mono",
                     *             "duration_seconds": 300.12,
                     *             "quality": {
                     *               "silence_seconds": 3.42,
                     *               "peak_dbfs": -1.2,
                     *               "has_clipping": false,
                     *               "clipped_samples_ratio": 0,
                     *               "average_loudness_lufs": -18.5
                     *             },
                     *             "tags": {
                     *               "title": "Звонок клиента"
                     *             }
                     *           }
                     *         },
                     *         "storage": {
                     *           "uploaded_at": "2026-09-30T10:00:00Z",
                     *           "retention_hours": 720,
                     *           "retention_expires_at": "2026-10-30T10:00:00Z"
                     *         },
                     *         "processing": {
                     *           "status": "completed",
                     *           "started_at": "2026-09-30T10:00:01Z",
                     *           "finished_at": "2026-09-30T10:00:05Z"
                     *         },
                     *         "statistics": {
                     *           "transcriptions_count": 1,
                     *           "analyses_count": 0
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["RecordingItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Файл или multipart-запрос превышает установленный лимит. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    importRecording: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RecordingImport"];
            };
        };
        responses: {
            /** @description Задача принята для асинхронного выполнения. Это не подтверждение завершения; состояние читается по ID ресурса. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "recording": {
                     *         "id": "fl-550e8400-e29b-41d4-a716-446655440000",
                     *         "source": "API",
                     *         "metadata": {
                     *           "branch_id": "BR-102",
                     *           "employee_name": "Иван Петров",
                     *           "tags": [
                     *             "входящий"
                     *           ]
                     *         },
                     *         "file": {
                     *           "filename": "call-7781.mp3",
                     *           "mime_type": "audio/mpeg",
                     *           "size_bytes": "8421120",
                     *           "checksum": "64d0f3027c7d2e51b3d0f1e74db735f6b4fe75bc3508599d24861f151b0ca0fe",
                     *           "checksum_algorithm": "sha256",
                     *           "download_url": "/v1/workspaces/ws-550e8400-e29b-41d4-a716-446655440000/recordings/fl-550e8400-e29b-41d4-a716-446655440000/download"
                     *         },
                     *         "audio": {
                     *           "duration_seconds": 300,
                     *           "recorded_at": "2026-09-30T09:55:00Z",
                     *           "technical": {
                     *             "container_format": "MP3",
                     *             "codec": "mp3",
                     *             "bitrate_kbps": 128,
                     *             "sample_rate_hz": 44100,
                     *             "channels": 1,
                     *             "channel_layout": "mono",
                     *             "duration_seconds": 300.12,
                     *             "quality": {
                     *               "silence_seconds": 3.42,
                     *               "peak_dbfs": -1.2,
                     *               "has_clipping": false,
                     *               "clipped_samples_ratio": 0,
                     *               "average_loudness_lufs": -18.5
                     *             },
                     *             "tags": {
                     *               "title": "Звонок клиента"
                     *             }
                     *           }
                     *         },
                     *         "storage": {
                     *           "uploaded_at": "2026-09-30T10:00:00Z",
                     *           "retention_hours": 720,
                     *           "retention_expires_at": "2026-10-30T10:00:00Z"
                     *         },
                     *         "processing": {
                     *           "status": "completed",
                     *           "started_at": "2026-09-30T10:00:01Z",
                     *           "finished_at": "2026-09-30T10:00:05Z"
                     *         },
                     *         "statistics": {
                     *           "transcriptions_count": 1,
                     *           "analyses_count": 0
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["RecordingItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    retryRecordingImport: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                recording_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RecordingImportRetry"];
            };
        };
        responses: {
            /** @description Задача принята для асинхронного выполнения. Это не подтверждение завершения; состояние читается по ID ресурса. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "recording": {
                     *         "id": "fl-550e8400-e29b-41d4-a716-446655440000",
                     *         "source": "API",
                     *         "metadata": {
                     *           "branch_id": "BR-102",
                     *           "employee_name": "Иван Петров",
                     *           "tags": [
                     *             "входящий"
                     *           ]
                     *         },
                     *         "file": {
                     *           "filename": "call-7781.mp3",
                     *           "mime_type": "audio/mpeg",
                     *           "size_bytes": "8421120",
                     *           "checksum": "64d0f3027c7d2e51b3d0f1e74db735f6b4fe75bc3508599d24861f151b0ca0fe",
                     *           "checksum_algorithm": "sha256",
                     *           "download_url": "/v1/workspaces/ws-550e8400-e29b-41d4-a716-446655440000/recordings/fl-550e8400-e29b-41d4-a716-446655440000/download"
                     *         },
                     *         "audio": {
                     *           "duration_seconds": 300,
                     *           "recorded_at": "2026-09-30T09:55:00Z",
                     *           "technical": {
                     *             "container_format": "MP3",
                     *             "codec": "mp3",
                     *             "bitrate_kbps": 128,
                     *             "sample_rate_hz": 44100,
                     *             "channels": 1,
                     *             "channel_layout": "mono",
                     *             "duration_seconds": 300.12,
                     *             "quality": {
                     *               "silence_seconds": 3.42,
                     *               "peak_dbfs": -1.2,
                     *               "has_clipping": false,
                     *               "clipped_samples_ratio": 0,
                     *               "average_loudness_lufs": -18.5
                     *             },
                     *             "tags": {
                     *               "title": "Звонок клиента"
                     *             }
                     *           }
                     *         },
                     *         "storage": {
                     *           "uploaded_at": "2026-09-30T10:00:00Z",
                     *           "retention_hours": 720,
                     *           "retention_expires_at": "2026-10-30T10:00:00Z"
                     *         },
                     *         "processing": {
                     *           "status": "completed",
                     *           "started_at": "2026-09-30T10:00:01Z",
                     *           "finished_at": "2026-09-30T10:00:05Z"
                     *         },
                     *         "statistics": {
                     *           "transcriptions_count": 1,
                     *           "analyses_count": 0
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["RecordingItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    getRecording: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                recording_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "recording": {
                     *         "id": "fl-550e8400-e29b-41d4-a716-446655440000",
                     *         "source": "API",
                     *         "metadata": {
                     *           "branch_id": "BR-102",
                     *           "employee_name": "Иван Петров",
                     *           "tags": [
                     *             "входящий"
                     *           ]
                     *         },
                     *         "file": {
                     *           "filename": "call-7781.mp3",
                     *           "mime_type": "audio/mpeg",
                     *           "size_bytes": "8421120",
                     *           "checksum": "64d0f3027c7d2e51b3d0f1e74db735f6b4fe75bc3508599d24861f151b0ca0fe",
                     *           "checksum_algorithm": "sha256",
                     *           "download_url": "/v1/workspaces/ws-550e8400-e29b-41d4-a716-446655440000/recordings/fl-550e8400-e29b-41d4-a716-446655440000/download"
                     *         },
                     *         "audio": {
                     *           "duration_seconds": 300,
                     *           "recorded_at": "2026-09-30T09:55:00Z",
                     *           "technical": {
                     *             "container_format": "MP3",
                     *             "codec": "mp3",
                     *             "bitrate_kbps": 128,
                     *             "sample_rate_hz": 44100,
                     *             "channels": 1,
                     *             "channel_layout": "mono",
                     *             "duration_seconds": 300.12,
                     *             "quality": {
                     *               "silence_seconds": 3.42,
                     *               "peak_dbfs": -1.2,
                     *               "has_clipping": false,
                     *               "clipped_samples_ratio": 0,
                     *               "average_loudness_lufs": -18.5
                     *             },
                     *             "tags": {
                     *               "title": "Звонок клиента"
                     *             }
                     *           }
                     *         },
                     *         "storage": {
                     *           "uploaded_at": "2026-09-30T10:00:00Z",
                     *           "retention_hours": 720,
                     *           "retention_expires_at": "2026-10-30T10:00:00Z"
                     *         },
                     *         "processing": {
                     *           "status": "completed",
                     *           "started_at": "2026-09-30T10:00:01Z",
                     *           "finished_at": "2026-09-30T10:00:05Z"
                     *         },
                     *         "statistics": {
                     *           "transcriptions_count": 1,
                     *           "analyses_count": 0
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["RecordingItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    deleteRecording: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                recording_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "recording": {
                     *         "id": "fl-550e8400-e29b-41d4-a716-446655440000",
                     *         "source": "API",
                     *         "metadata": {
                     *           "branch_id": "BR-102",
                     *           "employee_name": "Иван Петров",
                     *           "tags": [
                     *             "входящий"
                     *           ]
                     *         },
                     *         "file": {
                     *           "filename": "call-7781.mp3",
                     *           "mime_type": "audio/mpeg",
                     *           "size_bytes": "8421120",
                     *           "checksum": "64d0f3027c7d2e51b3d0f1e74db735f6b4fe75bc3508599d24861f151b0ca0fe",
                     *           "checksum_algorithm": "sha256",
                     *           "download_url": "/v1/workspaces/ws-550e8400-e29b-41d4-a716-446655440000/recordings/fl-550e8400-e29b-41d4-a716-446655440000/download"
                     *         },
                     *         "audio": {
                     *           "duration_seconds": 300,
                     *           "recorded_at": "2026-09-30T09:55:00Z",
                     *           "technical": {
                     *             "container_format": "MP3",
                     *             "codec": "mp3",
                     *             "bitrate_kbps": 128,
                     *             "sample_rate_hz": 44100,
                     *             "channels": 1,
                     *             "channel_layout": "mono",
                     *             "duration_seconds": 300.12,
                     *             "quality": {
                     *               "silence_seconds": 3.42,
                     *               "peak_dbfs": -1.2,
                     *               "has_clipping": false,
                     *               "clipped_samples_ratio": 0,
                     *               "average_loudness_lufs": -18.5
                     *             },
                     *             "tags": {
                     *               "title": "Звонок клиента"
                     *             }
                     *           }
                     *         },
                     *         "storage": {
                     *           "uploaded_at": "2026-09-30T10:00:00Z",
                     *           "retention_hours": 720,
                     *           "retention_expires_at": "2026-10-30T10:00:00Z"
                     *         },
                     *         "processing": {
                     *           "status": "completed",
                     *           "started_at": "2026-09-30T10:00:01Z",
                     *           "finished_at": "2026-09-30T10:00:05Z"
                     *         },
                     *         "statistics": {
                     *           "transcriptions_count": 1,
                     *           "analyses_count": 0
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["RecordingItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    updateRecording: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                recording_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RecordingUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "recording": {
                     *         "id": "fl-550e8400-e29b-41d4-a716-446655440000",
                     *         "source": "API",
                     *         "metadata": {
                     *           "branch_id": "BR-102",
                     *           "employee_name": "Иван Петров",
                     *           "tags": [
                     *             "входящий"
                     *           ]
                     *         },
                     *         "file": {
                     *           "filename": "call-7781.mp3",
                     *           "mime_type": "audio/mpeg",
                     *           "size_bytes": "8421120",
                     *           "checksum": "64d0f3027c7d2e51b3d0f1e74db735f6b4fe75bc3508599d24861f151b0ca0fe",
                     *           "checksum_algorithm": "sha256",
                     *           "download_url": "/v1/workspaces/ws-550e8400-e29b-41d4-a716-446655440000/recordings/fl-550e8400-e29b-41d4-a716-446655440000/download"
                     *         },
                     *         "audio": {
                     *           "duration_seconds": 300,
                     *           "recorded_at": "2026-09-30T09:55:00Z",
                     *           "technical": {
                     *             "container_format": "MP3",
                     *             "codec": "mp3",
                     *             "bitrate_kbps": 128,
                     *             "sample_rate_hz": 44100,
                     *             "channels": 1,
                     *             "channel_layout": "mono",
                     *             "duration_seconds": 300.12,
                     *             "quality": {
                     *               "silence_seconds": 3.42,
                     *               "peak_dbfs": -1.2,
                     *               "has_clipping": false,
                     *               "clipped_samples_ratio": 0,
                     *               "average_loudness_lufs": -18.5
                     *             },
                     *             "tags": {
                     *               "title": "Звонок клиента"
                     *             }
                     *           }
                     *         },
                     *         "storage": {
                     *           "uploaded_at": "2026-09-30T10:00:00Z",
                     *           "retention_hours": 720,
                     *           "retention_expires_at": "2026-10-30T10:00:00Z"
                     *         },
                     *         "processing": {
                     *           "status": "completed",
                     *           "started_at": "2026-09-30T10:00:01Z",
                     *           "finished_at": "2026-09-30T10:00:05Z"
                     *         },
                     *         "statistics": {
                     *           "transcriptions_count": 1,
                     *           "analyses_count": 0
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["RecordingItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    annulRecording: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                recording_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "recording": {
                     *         "id": "fl-550e8400-e29b-41d4-a716-446655440000",
                     *         "source": "API",
                     *         "metadata": {
                     *           "branch_id": "BR-102",
                     *           "employee_name": "Иван Петров",
                     *           "tags": [
                     *             "входящий"
                     *           ]
                     *         },
                     *         "file": {
                     *           "filename": "call-7781.mp3",
                     *           "mime_type": "audio/mpeg",
                     *           "size_bytes": "8421120",
                     *           "checksum": "64d0f3027c7d2e51b3d0f1e74db735f6b4fe75bc3508599d24861f151b0ca0fe",
                     *           "checksum_algorithm": "sha256",
                     *           "download_url": "/v1/workspaces/ws-550e8400-e29b-41d4-a716-446655440000/recordings/fl-550e8400-e29b-41d4-a716-446655440000/download"
                     *         },
                     *         "audio": {
                     *           "duration_seconds": 300,
                     *           "recorded_at": "2026-09-30T09:55:00Z",
                     *           "technical": {
                     *             "container_format": "MP3",
                     *             "codec": "mp3",
                     *             "bitrate_kbps": 128,
                     *             "sample_rate_hz": 44100,
                     *             "channels": 1,
                     *             "channel_layout": "mono",
                     *             "duration_seconds": 300.12,
                     *             "quality": {
                     *               "silence_seconds": 3.42,
                     *               "peak_dbfs": -1.2,
                     *               "has_clipping": false,
                     *               "clipped_samples_ratio": 0,
                     *               "average_loudness_lufs": -18.5
                     *             },
                     *             "tags": {
                     *               "title": "Звонок клиента"
                     *             }
                     *           }
                     *         },
                     *         "storage": {
                     *           "uploaded_at": "2026-09-30T10:00:00Z",
                     *           "retention_hours": 720,
                     *           "retention_expires_at": "2026-10-30T10:00:00Z"
                     *         },
                     *         "processing": {
                     *           "status": "completed",
                     *           "started_at": "2026-09-30T10:00:01Z",
                     *           "finished_at": "2026-09-30T10:00:05Z"
                     *         },
                     *         "statistics": {
                     *           "transcriptions_count": 1,
                     *           "analyses_count": 0
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["RecordingItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    downloadRecording: {
        parameters: {
            query?: never;
            header?: {
                /** @description Один диапазон bytes=start-end, bytes=start- или bytes=-suffix */
                Range?: string;
                /** @description При наличии возвращается полный файл */
                "If-Range"?: string;
            };
            path: {
                workspace_id: string;
                recording_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/octet-stream": string;
                };
            };
            /** @description Запрошенный диапазон байтов */
            206: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/octet-stream": string;
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Диапазон вне файла */
            416: {
                headers: {
                    "Content-Range"?: string;
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    retryRecordingAudioAnalysis: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                recording_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Задача принята для асинхронного выполнения. Это не подтверждение завершения; состояние читается по ID ресурса. */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "recording": {
                     *         "id": "fl-550e8400-e29b-41d4-a716-446655440000",
                     *         "source": "API",
                     *         "metadata": {
                     *           "branch_id": "BR-102",
                     *           "employee_name": "Иван Петров",
                     *           "tags": [
                     *             "входящий"
                     *           ]
                     *         },
                     *         "file": {
                     *           "filename": "call-7781.mp3",
                     *           "mime_type": "audio/mpeg",
                     *           "size_bytes": "8421120",
                     *           "checksum": "64d0f3027c7d2e51b3d0f1e74db735f6b4fe75bc3508599d24861f151b0ca0fe",
                     *           "checksum_algorithm": "sha256",
                     *           "download_url": "/v1/workspaces/ws-550e8400-e29b-41d4-a716-446655440000/recordings/fl-550e8400-e29b-41d4-a716-446655440000/download"
                     *         },
                     *         "audio": {
                     *           "duration_seconds": 300,
                     *           "recorded_at": "2026-09-30T09:55:00Z",
                     *           "technical": {
                     *             "container_format": "MP3",
                     *             "codec": "mp3",
                     *             "bitrate_kbps": 128,
                     *             "sample_rate_hz": 44100,
                     *             "channels": 1,
                     *             "channel_layout": "mono",
                     *             "duration_seconds": 300.12,
                     *             "quality": {
                     *               "silence_seconds": 3.42,
                     *               "peak_dbfs": -1.2,
                     *               "has_clipping": false,
                     *               "clipped_samples_ratio": 0,
                     *               "average_loudness_lufs": -18.5
                     *             },
                     *             "tags": {
                     *               "title": "Звонок клиента"
                     *             }
                     *           }
                     *         },
                     *         "storage": {
                     *           "uploaded_at": "2026-09-30T10:00:00Z",
                     *           "retention_hours": 720,
                     *           "retention_expires_at": "2026-10-30T10:00:00Z"
                     *         },
                     *         "processing": {
                     *           "status": "completed",
                     *           "started_at": "2026-09-30T10:00:01Z",
                     *           "finished_at": "2026-09-30T10:00:05Z"
                     *         },
                     *         "statistics": {
                     *           "transcriptions_count": 1,
                     *           "analyses_count": 0
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["RecordingItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    listTranscriptionScenarios: {
        parameters: {
            query?: {
                page_size?: number;
                offset?: number;
                search?: string;
                status?: string[];
                model?: string[];
                trigger_type?: string[];
                sort_by?: string;
                sort_direction?: string;
            };
            header?: never;
            path: {
                workspace_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TranscriptionScenarioList"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    getTranscriptionScenario: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                scenario_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TranscriptionScenarioItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    setTranscriptionScenarioActive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                scenario_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ActivationRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TranscriptionScenarioItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    listTranscriptionScenarioExecutions: {
        parameters: {
            query?: {
                page_size?: number;
                offset?: number;
                status?: string[];
            };
            header?: never;
            path: {
                workspace_id: string;
                scenario_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TranscriptionScenarioExecutionList"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    startTranscriptionScenarioExecution: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                scenario_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TranscriptionScenarioExecutionCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TranscriptionScenarioExecutionItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    startTranscriptionRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                recording_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TranscriptionRunCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TranscriptionRunItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    listTranscriptionRuns: {
        parameters: {
            query?: {
                recording_id?: string;
                job_id?: string;
                page_size?: number;
                offset?: number;
                transcription_id?: string;
                file_id?: string;
                search?: string;
                /** @description Статус списка: no_speech — успешное распознавание без речи; completed — успешное распознавание с текстом. */
                status?: string[];
                scenario?: string[];
                model?: string[];
                /** @description not_annulled — только неаннулированные (по умолчанию); annulled — только аннулированные; all — все результаты. */
                annulment_status?: "not_annulled" | "annulled" | "all";
                has_summary?: boolean;
                has_diarization?: boolean;
                /** @description Показывать исходные запуски, для которых создан повтор с retry_of_id. */
                include_retried?: boolean;
                words_from?: number;
                words_to?: number;
                created_from?: string;
                created_to?: string;
                /** @description Включительная нижняя граница даты и времени исходной записи. */
                recorded_from?: string;
                /** @description Включительная верхняя граница даты и времени исходной записи. */
                recorded_to?: string;
                /** @description URL-encoded JSON-массив; RFC 3986 encoding выполняет HTTP-клиент. В RPC — repeated MetadataFilter. */
                metadata_filters?: string;
                metadata_logic?: "and" | "or";
                /** @description URL-encoded JSON-дерево И/ИЛИ. Не совмещается с непустым metadata_filters или metadata.*; metadata_logic применяется только к плоскому формату. */
                metadata_group?: string;
                /** @description Поле сортировки; recordedAt — дата и время исходной записи, пустые значения всегда в конце. */
                sort_by?: string;
                sort_direction?: string;
            };
            header?: never;
            path: {
                workspace_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TranscriptionRunList"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    getTranscriptionRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TranscriptionRunItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    getRecordingTranscript: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                recording_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "transcript": {
                     *         "id": "550e8400-e29b-41d4-a716-446655440000",
                     *         "recording_id": "fl-550e8400-e29b-41d4-a716-446655440000",
                     *         "transcription_run_id": "trn-550e8400-e29b-41d4-a716-446655440000",
                     *         "content": {
                     *           "language": "ru",
                     *           "segments": [
                     *             {
                     *               "text": "Здравствуйте, уточните стоимость.",
                     *               "time_range": {
                     *                 "start_seconds": 0.5,
                     *                 "end_seconds": 2.4
                     *               },
                     *               "absolute_time_range": {
                     *                 "start_seconds": 0.5,
                     *                 "end_seconds": 2.4
                     *               },
                     *               "speaker_id": "0",
                     *               "confidence": 0.96
                     *             }
                     *           ],
                     *           "words": [
                     *             {
                     *               "text": "Здравствуйте,",
                     *               "time_range": {
                     *                 "start_seconds": 0.5,
                     *                 "end_seconds": 1.1
                     *               },
                     *               "absolute_time_range": {
                     *                 "start_seconds": 0.5,
                     *                 "end_seconds": 1.1
                     *               },
                     *               "speaker_id": "0",
                     *               "confidence": 0.98
                     *             }
                     *           ],
                     *           "search_results": []
                     *         },
                     *         "summary": {
                     *           "status": "ready",
                     *           "text": "Клиент уточнил стоимость.",
                     *           "detail": {
                     *             "overview": "Клиент уточнил стоимость.",
                     *             "topics": [
                     *               "Стоимость"
                     *             ],
                     *             "key_events": [
                     *               "Клиент запросил цену"
                     *             ],
                     *             "problems": []
                     *           }
                     *         },
                     *         "statistics": {
                     *           "word_count": 3,
                     *           "characters_with_spaces": 33,
                     *           "characters_without_spaces": 31
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["TranscriptItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    getTranscript: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "transcript": {
                     *         "id": "550e8400-e29b-41d4-a716-446655440000",
                     *         "recording_id": "fl-550e8400-e29b-41d4-a716-446655440000",
                     *         "transcription_run_id": "trn-550e8400-e29b-41d4-a716-446655440000",
                     *         "content": {
                     *           "language": "ru",
                     *           "segments": [
                     *             {
                     *               "text": "Здравствуйте, уточните стоимость.",
                     *               "time_range": {
                     *                 "start_seconds": 0.5,
                     *                 "end_seconds": 2.4
                     *               },
                     *               "absolute_time_range": {
                     *                 "start_seconds": 0.5,
                     *                 "end_seconds": 2.4
                     *               },
                     *               "speaker_id": "0",
                     *               "confidence": 0.96
                     *             }
                     *           ],
                     *           "words": [
                     *             {
                     *               "text": "Здравствуйте,",
                     *               "time_range": {
                     *                 "start_seconds": 0.5,
                     *                 "end_seconds": 1.1
                     *               },
                     *               "absolute_time_range": {
                     *                 "start_seconds": 0.5,
                     *                 "end_seconds": 1.1
                     *               },
                     *               "speaker_id": "0",
                     *               "confidence": 0.98
                     *             }
                     *           ],
                     *           "search_results": []
                     *         },
                     *         "summary": {
                     *           "status": "ready",
                     *           "text": "Клиент уточнил стоимость.",
                     *           "detail": {
                     *             "overview": "Клиент уточнил стоимость.",
                     *             "topics": [
                     *               "Стоимость"
                     *             ],
                     *             "key_events": [
                     *               "Клиент запросил цену"
                     *             ],
                     *             "problems": []
                     *           }
                     *         },
                     *         "statistics": {
                     *           "word_count": 3,
                     *           "characters_with_spaces": 33,
                     *           "characters_without_spaces": 31
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["TranscriptItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    exportTranscript: {
        parameters: {
            query: {
                format: "srt" | "vtt" | "txt" | "txt_timestamps";
            };
            header?: never;
            path: {
                workspace_id: string;
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Файл текста расшифровки в выбранном формате, UTF-8. */
            200: {
                headers: {
                    /** @description attachment с именем выбранного запуска и расширением формата. */
                    "Content-Disposition"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/x-subrip": string;
                    "text/vtt": string;
                    "text/plain": string;
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    retryTranscriptionRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TranscriptionRunItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    cancelTranscriptionRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TranscriptionRunItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    annulTranscriptionRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TranscriptionRunItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    searchAnalysisCriteria: {
        parameters: {
            query?: {
                q?: string;
                page_size?: number;
            };
            header?: never;
            path: {
                workspace_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Актуальные критерии собственного Workspace. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisCriterionSearchResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    listAnalysisScenarios: {
        parameters: {
            query?: {
                page_size?: number;
                offset?: number;
                search?: string;
                status?: string[];
                model?: string[];
                trigger_type?: string[];
                sort_by?: string;
                sort_direction?: string;
            };
            header?: never;
            path: {
                workspace_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisScenarioList"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    getAnalysisScenario: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                scenario_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisScenarioItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    setAnalysisScenarioActive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                scenario_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ActivationRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisScenarioItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    listAnalysisScenarioExecutions: {
        parameters: {
            query?: {
                page_size?: number;
                offset?: number;
                status?: string[];
            };
            header?: never;
            path: {
                workspace_id: string;
                scenario_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisScenarioExecutionList"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    startAnalysisScenarioExecution: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                scenario_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AnalysisScenarioExecutionCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisScenarioExecutionItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    startAnalysisRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                recording_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AnalysisRunCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisRunItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    listAnalysisRuns: {
        parameters: {
            query?: {
                is_test?: boolean;
                /** @description not_annulled — только неаннулированные (по умолчанию); annulled — только аннулированные; all — все результаты. */
                annulment_status?: "not_annulled" | "annulled" | "all";
                recording_id?: string;
                transcription_run_id?: string;
                execution_id?: string;
                id?: string;
                file_id?: string;
                transcription_id?: string;
                search?: string;
                status?: string[];
                scenario?: string[];
                model?: string[];
                transcription_scenario?: string[];
                has_summary?: boolean;
                /** @description Минимальное количество отклонений включительно. */
                flags_from?: number;
                /** @description Максимальное количество отклонений включительно. */
                flags_to?: number;
                /** @description Показывать исходные запуски, для которых создан повтор с retry_of_id. */
                include_retried?: boolean;
                created_from?: string;
                created_to?: string;
                /** @description Включительная нижняя граница даты и времени исходной записи. */
                recorded_from?: string;
                /** @description Включительная верхняя граница даты и времени исходной записи. */
                recorded_to?: string;
                criterion_id?: string;
                question_op?: string;
                question_value?: string;
                /** @description JSON-массив условий {scenario_id, criterion_id, op, value?, values?}. Операторы yes/no — boolean, contains/filled/empty — текст, any — список. filled/empty не требуют value/values и проверяют существующий текстовый ответ применимого вопроса snapshot; отсутствие ответа или результата не считается пустотой. Между условиями И, между values ИЛИ. */
                criterion_filters?: string;
                /** @description URL-encoded JSON-массив; RFC 3986 encoding выполняет HTTP-клиент. В RPC — repeated MetadataFilter. */
                metadata_filters?: string;
                metadata_logic?: "and" | "or";
                /** @description URL-encoded JSON-дерево И/ИЛИ. Не совмещается с непустым metadata_filters или metadata.*; metadata_logic применяется только к плоскому формату. */
                metadata_group?: string;
                /** @description Поле сортировки; recordedAt — дата и время исходной записи, пустые значения всегда в конце. */
                sort_by?: string;
                sort_direction?: string;
                page_size?: number;
                offset?: number;
            };
            header?: never;
            path: {
                workspace_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisRunList"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    getAnalysisRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisRunDetailResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    getAnalysisResult: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                result_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisRunDetailResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    retryAnalysisRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisRunDetailResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    annulAnalysisRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisRunDetailResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    cancelAnalysisRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workspace_id: string;
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisRunDetailResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    getRecordingAnalysisResult: {
        parameters: {
            query?: {
                /** @description Включить полную карточку аудиофайла с метаданными. */
                include_recording?: boolean;
            };
            header?: never;
            path: {
                workspace_id: string;
                recording_id: string;
                analysis_run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisResultItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    listAnalysisResults: {
        parameters: {
            query?: {
                recording_id?: string;
                /** @description not_annulled — только неаннулированные (по умолчанию); annulled — только аннулированные; all — все результаты. */
                annulment_status?: "not_annulled" | "annulled" | "all";
                transcription_run_id?: string;
                /** @description Фильтр по идентификатору сценария анализа. */
                analysis_scenario_id?: string;
                /** @description Включить полную карточку аудиофайла с метаданными. */
                include_recording?: boolean;
                page_size?: number;
                offset?: number;
            };
            header?: never;
            path: {
                workspace_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisResultList"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    listAnalysisCriterionTemplates: {
        parameters: {
            query?: {
                locale?: string;
                category?: string;
            };
            header?: never;
            path: {
                workspace_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisTemplateList"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
    getAnalysisCriterionTemplateVersion: {
        parameters: {
            query?: {
                locale?: string;
            };
            header?: never;
            path: {
                workspace_id: string;
                template_id: string;
                version: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AnalysisTemplateItemResponse"];
                };
            };
            /** @description Требуется действительная авторизация. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Недостаточно прав или scope. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ресурс не найден либо недоступен в текущем контексте. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Конфликт текущего состояния или версии. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Ошибка полей или бизнес-валидации. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Превышен действующий лимит обращений. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
            /** @description Внутренняя ошибка без раскрытия технических деталей. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ErrorResponse"];
                };
            };
        };
    };
}

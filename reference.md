# Reference

## Actions

<details><summary><code>client.actions.<a href="/src/api/resources/actions/client/Client.ts">retrieve</a>({ ...params }) -> TremiApi.PublicActionExecution</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve one manual or completion-action execution. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.actions.retrieve({
  action_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.ActionsRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ActionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.actions.<a href="/src/api/resources/actions/client/Client.ts">rerunCreate</a>({ ...params }) -> TremiApi.PublicActionExecution</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Deliberately replay one eligible action with no body or an empty object. Each accepted replay can repeat the external effect. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.actions.rerunCreate({
  action_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.ActionsRerunCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ActionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.actions.<a href="/src/api/resources/actions/client/Client.ts">resumeCreate</a>({ ...params }) -> TremiApi.PublicActionExecution</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

After organization reinstatement, continue the original action using its saved request and schedule. Send its exact suspension pause timestamp. Repeating the same request returns the original execution. A separate credit hold continues to apply. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.actions.resumeCreate({
  action_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  suspension_paused_at: '2026-12-12T09:03:00.987654Z',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.StrategyActionExecutionResumeRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ActionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.actions.<a href="/src/api/resources/actions/client/Client.ts">skipRetrieve</a>({ ...params }) -> TremiApi.PublicActionSkipContext</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Describe frozen dependent paths without contacting any external provider. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.actions.skipRetrieve({
  action_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.ActionsSkipRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ActionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.actions.<a href="/src/api/resources/actions/client/Client.ts">skipCreate</a>({ ...params }) -> TremiApi.PublicActionExecution</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Skip and continue only the eligible original chain, never independent work. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.actions.skipCreate({
  action_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  analysis_revision: 5,
  acknowledgment_revision: 10,
  observed_action_version: 'observed_action_version',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.ActionSkipRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ActionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Ai

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">cancel</a>({ ...params }) -> TremiApi.AiCancellation</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Cancel the caller's own running request. An in-flight provider call may still be metered. If already finished, return its terminal outcome. Repeat safely. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.cancel({
  "request_id": "a5b134b0-8d75-40ce-87d6-000000000013"
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.AiCancelRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationActionDesign</a>({ ...params }) -> TremiApi.ActionDesignOperationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Propose one completion action for the supplied working draft or saved target. Omit action_key when adding. Refinement or replacement requires a selected action key. Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action. Review the result before making any change. No workspace writes, deliveries or page edits occur. Use a new UUID for each operation, including a clarification follow-up. For transport retries reuse the original request ID and body. A duplicate never starts new inference. Results are not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationActionDesign({
  "request_id": "a5b134b0-8d75-40ce-87d6-000000000007",
  "case": {
    "trigger": "explicit",
    "automation_context": {
      "working_draft": {
        "name": "Send a follow-up email",
        "config": {
          "schema_version": 1,
          "inputs": [
            {
              "key": "email",
              "label": "Email address",
              "type": "email"
            }
          ],
          "trigger": {
            "type": "manual"
          },
          "completion": {},
          "pursuit": {
            "destinations": {
              "email_input": "email"
            },
            "steps": [
              {
                "key": "follow_up",
                "channel": "email",
                "subject": "Follow-up",
                "body": "Thanks for your time."
              }
            ]
          }
        },
        "description": "Send a customer follow-up."
      }
    },
    "user_intent": {
      "action_kind": "flag_for_review",
      "edit": "add",
      "goal": "Flag completed follow-ups for staff review."
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.ActionDesignOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationAnalysis</a>({ ...params }) -> TremiApi.AnalysisOperationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Ask a question about one saved automation in the workspace. Omit run_ids to consider relevant authorized runs. An empty list selects no runs. Attempt-only restrictions are unsupported. The answer cites inspected runs and communication attempts. Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action. Review the result before making any change. No workspace writes, deliveries or page edits occur. Use a new UUID for each operation, including a clarification follow-up. For transport retries reuse the original request ID and body. A duplicate never starts new inference. Results are not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationAnalysis({
  "request_id": "a5b134b0-8d75-40ce-87d6-000000000008",
  "case": {
    "trigger": "explicit",
    "automation_context": {
      "automation_id": "a703d384-0b82-46b3-868e-5cc179f05a17"
    },
    "user_intent": {
      "goal": "Which follow-ups received a reply? Cite the supporting evidence."
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.AnalysisOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationAuthor</a>({ ...params }) -> TremiApi.AuthorOperationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Propose a complete automation from user_intent.goal. Supply the current working_draft for refinement. For saved automations include the target automation ID, version and draft revision to detect stale work. Omit interaction_context until the user shares observations or answers. Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action. Review the result before making any change. No workspace writes, deliveries or page edits occur. Use a new UUID for each operation, including a clarification follow-up. For transport retries reuse the original request ID and body. A duplicate never starts new inference. Results are not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationAuthor({
  "request_id": "a5b134b0-8d75-40ce-87d6-000000000004",
  "case": {
    "trigger": "explicit",
    "user_intent": {
      "goal": "Draft a manual email reminder using the customer\u2019s email address and estimate number."
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.AuthorOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationCommunicationDesign</a>({ ...params }) -> TremiApi.CommunicationDesignOperationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Propose an email, SMS, call or AI chat. Add a new step without a step key. Refinement and replacement require a selected step key and a working draft or saved target. Omit edit to infer the scope from the step selection. Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action. Review the result before making any change. No workspace writes, deliveries or page edits occur. Use a new UUID for each operation, including a clarification follow-up. For transport retries reuse the original request ID and body. A duplicate never starts new inference. Results are not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationCommunicationDesign({
  "request_id": "a5b134b0-8d75-40ce-87d6-000000000005",
  "case": {
    "trigger": "explicit",
    "user_intent": {
      "channel": "email",
      "goal": "Draft an email requesting a delivery date.",
      "edit": "add"
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.CommunicationDesignOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationsConfiguration</a>() -> TremiApi.OperationConfiguration</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Check support for business contract two, available operations, local features and optional deployment capture and transport limits. Omitted limits use the built-in defaults. Check the required scope separately for each operation. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationsConfiguration();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationDiscover</a>({ ...params }) -> TremiApi.DiscoverOperationSuccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Find published automations and suggest reusable ideas. Supply a goal, page evidence or relevant facts where available. An optional automation_ids list restricts the whole eligible catalog. Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action. Review the result before making any change. No workspace writes, deliveries or page edits occur. Use a new UUID for each operation, including a clarification follow-up. For transport retries reuse the original request ID and body. A duplicate never starts new inference. Results are not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationDiscover({
  "request_id": "a5b134b0-8d75-40ce-87d6-000000000002",
  "case": {
    "trigger": "explicit",
    "user_intent": {
      "goal": "Find a published automation for sending estimate reminders."
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.DiscoverOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationDiscoverRecords</a>({ ...params }) -> TremiApi.DiscoverRecordsOperationSuccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Use an explicit Add from page action with a Read/Run key. Supply authorized graph observations in reading order and keep captured values local. Each returned binding joins one collection source to an exact observed node for the given record. Resolve values locally and review them before use. Missing fields have no binding. Only shareable sources are eligible for remote input matching. A successful empty result means no collections were found. Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action. Review the result before making any change. No workspace writes, deliveries or page edits occur. Use a new UUID for each operation, including a clarification follow-up. For transport retries reuse the original request ID and body. A duplicate never starts new inference. Results are not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationDiscoverRecords({
  "request_id": "6d35ad91-ee9c-46d2-b745-2d30dd24b777",
  "case": {
    "trigger": "explicit",
    "page_context": {
      "active_page_ref": "contacts",
      "pages": [
        {
          "ref": "contacts",
          "origin": "https://example.test",
          "complete": true,
          "nodes": [
            {
              "ref": "table",
              "kind": "table",
              "label": "contacts"
            },
            {
              "ref": "row-a",
              "kind": "row",
              "parent": "table"
            },
            {
              "ref": "a-name",
              "kind": "cell",
              "parent": "row-a",
              "label": "name",
              "label_ref": "label-name"
            },
            {
              "ref": "a-mobile",
              "kind": "cell",
              "parent": "row-a",
              "label": "mobile",
              "label_ref": "label-mobile"
            },
            {
              "ref": "a-email",
              "kind": "cell",
              "parent": "row-a",
              "label": "email",
              "label_ref": "label-email"
            },
            {
              "ref": "row-b",
              "kind": "row",
              "parent": "table"
            },
            {
              "ref": "b-name",
              "kind": "cell",
              "parent": "row-b",
              "label_ref": "label-name"
            },
            {
              "ref": "b-mobile",
              "kind": "cell",
              "parent": "row-b",
              "label_ref": "label-mobile"
            }
          ]
        }
      ]
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.DiscoverRecordsOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationFindings</a>({ ...params }) -> TremiApi.FindingsOperationSuccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Suggest additional phone or chat findings. Include previously reviewed definitions in existing and declined keys or labels in excluded_findings. If selecting an existing step, provide the working draft or saved target that owns it. Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action. Review the result before making any change. No workspace writes, deliveries or page edits occur. Use a new UUID for each operation, including a clarification follow-up. For transport retries reuse the original request ID and body. A duplicate never starts new inference. Results are not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationFindings({
  "request_id": "a5b134b0-8d75-40ce-87d6-000000000006",
  "case": {
    "trigger": "explicit",
    "user_intent": {
      "channel": "call",
      "goal": "Capture the preferred collection date when the customer confirms it."
    },
    "interaction_context": {
      "excluded_findings": [
        "customer_phone"
      ]
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.FindingsOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationMatch</a>({ ...params }) -> TremiApi.MatchOperationSuccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Supply either automation_context.fields for an unsaved form or automation_id, published_version and ordered input_keys together for a published form. Use page evidence, authorized facts or an explicit source_descriptors offer. A descriptor offer excludes supplied facts, can accompany the page that qualifies its references, and limits eligible sources even if other nodes are present. An empty offer permits no sources. Omit hints unless explicitly shared. Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action. Review the result before making any change. No workspace writes, deliveries or page edits occur. Use a new UUID for each operation, including a clarification follow-up. For transport retries reuse the original request ID and body. A duplicate never starts new inference. Results are not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationMatch({
  "request_id": "a5b134b0-8d75-40ce-87d6-000000000003",
  "case": {
    "trigger": "explicit",
    "automation_context": {
      "fields": [
        {
          "key": "approval_status",
          "label": "Prior authorization",
          "type": "string"
        }
      ]
    },
    "page_context": {
      "active_page_ref": "estimate-17",
      "pages": [
        {
          "ref": "estimate-17",
          "origin": "https://example.test",
          "complete": true,
          "nodes": [
            {
              "ref": "approval",
              "kind": "text",
              "label": "Prior authorization",
              "text": "Pending"
            }
          ]
        }
      ]
    },
    "user_intent": {
      "goal": "Read the prior authorization status on the active estimate."
    },
    "interaction_context": {
      "source_descriptors": [
        {
          "source": {
            "type": "field",
            "page_ref": "estimate-17",
            "ref": "approval"
          },
          "label": "Prior authorization",
          "input_keys": [
            "approval_status"
          ]
        }
      ]
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.MatchOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationOutputMappings</a>({ ...params }) -> TremiApi.OutputMappingsOperationSuccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Provide approved finding descriptors without result values. Where a finding key repeats, qualify each descriptor with a distinct origin. Include the active page for destination suggestions. Automatic requests reuse only confirmed associations. Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action. Review the result before making any change. No workspace writes, deliveries or page edits occur. Use a new UUID for each operation, including a clarification follow-up. For transport retries reuse the original request ID and body. A duplicate never starts new inference. Results are not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationOutputMappings({
  "request_id": "a5b134b0-8d75-40ce-87d6-000000000010",
  "case": {
    "trigger": "explicit",
    "page_context": {
      "active_page_ref": "estimate-17",
      "pages": [
        {
          "ref": "estimate-17",
          "origin": "https://example.test",
          "complete": true,
          "nodes": [
            {
              "ref": "notes",
              "kind": "control",
              "control_type": "textarea",
              "label": "Internal notes",
              "editable": true
            }
          ]
        }
      ]
    },
    "interaction_context": {
      "findings": [
        {
          "ref": "approval-status",
          "key": "approval_status",
          "label": "Prior authorization",
          "type": "string"
        }
      ]
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.OutputMappingsOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationPopulate</a>({ ...params }) -> TremiApi.PopulateOperationSuccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Supply a pinned published form or unsaved input definitions, then choose either form rows or a collection scope. Empty sources exclude all sources. Keep captured values local and send descriptors and compatibility only. An explicit user action may request a fill or a suggestion. Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action. Review the result before making any change. No workspace writes, deliveries or page edits occur. Use a new UUID for each operation, including a clarification follow-up. For transport retries reuse the original request ID and body. A duplicate never starts new inference. Results are not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationPopulate({
  "request_id": "a5b134b0-8d75-40ce-87d6-000000000011",
  "case": {
    "trigger": "explicit",
    "automation_context": {
      "fields": [
        {
          "key": "approval_status",
          "label": "Prior authorization",
          "type": "string"
        }
      ]
    },
    "page_context": {
      "active_page_ref": "estimate-17",
      "pages": [
        {
          "ref": "estimate-17",
          "origin": "https://example.test",
          "complete": true,
          "nodes": [
            {
              "ref": "approval",
              "kind": "text",
              "label": "Prior authorization"
            }
          ]
        }
      ]
    },
    "user_intent": {
      "population_action": "suggest"
    },
    "interaction_context": {
      "rows": [
        {
          "row_ref": "estimate-form",
          "record": null,
          "page_ref": "estimate-17",
          "input_keys": [
            "approval_status"
          ],
          "states": [
            {
              "key": "approval_status",
              "state": "blank"
            }
          ],
          "sources": [
            {
              "type": "field",
              "page_ref": "estimate-17",
              "ref": "approval"
            }
          ],
          "compatibility": [
            {
              "key": "approval_status",
              "source": {
                "type": "field",
                "page_ref": "estimate-17",
                "ref": "approval"
              },
              "state": "compatible"
            }
          ]
        }
      ]
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PopulateOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationPrepare</a>({ ...params }) -> TremiApi.PrepareOperationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Prepare text using the first supplied evidence in this order: output_text, selected_text, run_id. Blank text deliberately withholds evidence and prevents fallback to a run. Omit page_context for manual placement. Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action. Review the result before making any change. No workspace writes, deliveries or page edits occur. Use a new UUID for each operation, including a clarification follow-up. For transport retries reuse the original request ID and body. A duplicate never starts new inference. Results are not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationPrepare({
  "request_id": "a5b134b0-8d75-40ce-87d6-000000000009",
  "case": {
    "trigger": "explicit",
    "user_intent": {
      "goal": "Draft a concise internal note for the estimate."
    },
    "interaction_context": {
      "selected_text": "Prior authorization is pending."
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PrepareOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.ai.<a href="/src/api/resources/ai/client/Client.ts">operationRecommend</a>({ ...params }) -> TremiApi.RecommendOperationSuccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Rank authorized published automations. Omit automation_context to use the full workspace catalog. An empty automation_ids list offers none. Page observations and confirmed relationships are optional. Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action. Review the result before making any change. No workspace writes, deliveries or page edits occur. Use a new UUID for each operation, including a clarification follow-up. For transport retries reuse the original request ID and body. A duplicate never starts new inference. Results are not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.ai.operationRecommend({
  "request_id": "a5b134b0-8d75-40ce-87d6-000000000001",
  "case": {
    "trigger": "automatic",
    "page_context": {
      "active_page_ref": "estimate-17",
      "pages": [
        {
          "ref": "estimate-17",
          "origin": "https://example.test",
          "complete": true,
          "nodes": [
            {
              "ref": "heading",
              "kind": "heading",
              "text": "Open estimates"
            }
          ]
        }
      ]
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RecommendOperationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Automations

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">list</a>({ ...params }) -> TremiApi.PaginatedPublicAutomationSummaryList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List automations and their current metadata across all lifecycle statuses in the key's organization. Each summary includes published input declarations. A null `published_version` means no publication. A numbered publication can have an empty `inputs` array. Use `metadata` to filter the results before pagination. Results are sorted by name by default. Set `ordering` to `created_at` or `updated_at` to sort by those timestamps. Prefix either field with `-` for descending order. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.list({
  "limit": 9,
  "offset": 6,
  "metadata": "{\"external_system\": {\"name\": \"crm\"}}",
  "ordering": [
    "-updated_at"
  ]
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.AutomationsListRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">create</a>({ ...params }) -> TremiApi.PublicAutomationSummary</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a draft from a JSON automation configuration. Incomplete choices and stale communication references can be saved. Validate the configuration to see which findings must be resolved before publication. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.create({
  "name": "Send a follow-up email",
  "config": {
    "schema_version": 1,
    "inputs": [
      {
        "key": "email",
        "label": "Email address",
        "type": "email"
      }
    ],
    "trigger": {
      "type": "manual"
    },
    "completion": {},
    "pursuit": {
      "destinations": {
        "email_input": "email"
      },
      "steps": [
        {
          "key": "follow_up",
          "channel": "email",
          "subject": "Follow-up",
          "body": "Thanks for your time."
        }
      ]
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PublicAutomationCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">retrieve</a>({ ...params }) -> TremiApi.PublicAutomationDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Read the published version and its input keys, types, required status, and any choices. Use these keys when starting a run or mapping the inputs of a Run Workflow action. When scheduled_at_input names an input, supply the future first outreach time through that input. Otherwise the run request can carry scheduled_at directly. Use published_steps with Read / Run or higher to identify one communication to test. An unpublished automation has no published input contract. Metadata reports the current workspace annotations regardless of the publication. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.retrieve({
  automation_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.AutomationsRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">partialUpdate</a>({ ...params }) -> TremiApi.PublicAutomationMetadata</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Change the name or description of an automation. Omitted fields retain their current values. To change caller-owned JSON instead, [update automation metadata](https://app.tremi.ai/api/public/v1/#tag/automations/operation/automations_metadata_partial_update). Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.partialUpdate({
  "automation_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "name": "Follow up with contacts"
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PatchedPublicAutomationMetadataRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">activationPreflightRetrieve</a>({ ...params }) -> TremiApi.StrategyActivationPreflight</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Inspect the published version for issues that must be resolved before enabling it. Supply expected_draft_revision to review a draft candidate for publication and activation together. Advisory warnings stay separate from activation issues. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.activationPreflightRetrieve({
  automation_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  expected_draft_revision: 2,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.AutomationsActivationPreflightRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">bulkRunsCreate</a>({ ...params }) -> TremiApi.PublicBulkRunResult</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Accept all selected rows together for one version of an enabled automation. [Validate the batch](https://app.tremi.ai/api/public/v1/#tag/automations/operation/automations_bulk_runs_validate_create) before submitting the reviewed version, time zone, spacing and rows. Tremi revalidates before accepting the whole batch. Use an explicit offset for local times skipped or repeated by daylight saving. Use `group_id`, when present, to [read current group progress](https://app.tremi.ai/api/public/v1/#tag/run-groups/operation/run_groups_retrieve). Top-level metadata belongs to the batch. Each row can save independent run metadata. Keep the same `Idempotency-Key` and batch data when retrying a submission. A newly accepted batch returns HTTP 201 with `Idempotent-Replay: false`. An exact retry returns the original group ID and row-to-run mapping with HTTP 200 and `Idempotent-Replay: true`. Reusing the idempotency key for a different batch in the same scope returns HTTP 409. The scope is specific to the automation and the organization API key's identity. Rotating the existing key's secret preserves that identity. A different API key, even for the same organization, can submit a duplicate batch. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.bulkRunsCreate({
  "automation_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "Idempotency-Key": "96cc9dfc-e428-4b15-bb5f-cf552f50524f",
  "body": {
    "timezone": "UTC",
    "spacing": {
      "mode": "normal"
    },
    "rows": [
      {
        "row_id": "contact-1",
        "position": 0,
        "inputs": {
          "email": "contact@example.test"
        }
      }
    ],
    "automation_version": 1
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.AutomationsBulkRunsCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">bulkRunsValidateCreate</a>({ ...params }) -> TremiApi.PublicBulkRunPreview</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Preview selected rows and effective schedules without creating runs. Provide an IANA time zone and an explicit offset for local times skipped or repeated by a daylight saving transition. HTTP 200 can contain `valid: false`. Review the top-level and per-row errors before you [submit the same batch](https://app.tremi.ai/api/public/v1/#tag/automations/operation/automations_bulk_runs_create). Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.bulkRunsValidateCreate({
  "automation_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "body": {
    "timezone": "UTC",
    "spacing": {
      "mode": "normal"
    },
    "rows": [
      {
        "row_id": "contact-1",
        "position": 0,
        "inputs": {
          "email": "contact@example.test"
        }
      }
    ],
    "automation_version": 1
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.AutomationsBulkRunsValidateCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">configurationRetrieve</a>({ ...params }) -> TremiApi.StrategyConfigurationState</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Read the published configuration and any saved draft. If no draft exists, `draft` is null. Copy the current `draft_revision` into `expected_draft_revision` when you save or publish an edit. Provider credentials are write-only. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.configurationRetrieve({
  automation_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.AutomationsConfigurationRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">configurationUpdate</a>({ ...params }) -> TremiApi.StrategyConfigurationState</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

[Read the automation configuration](https://app.tremi.ai/api/public/v1/#tag/automations/operation/automations_configuration_retrieve) and copy its `draft_revision` into `expected_draft_revision`. Submit the reviewed draft under `configuration`. The published version stays available to live runs. If HTTP 409 reports that the draft changed, read it again and review the intervening edits before saving with the new revision. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.configurationUpdate({
  "automation_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "expected_draft_revision": 1,
  "configuration": {
    "config": {
      "schema_version": 1,
      "inputs": [
        {
          "key": "email",
          "label": "Email address",
          "type": "email"
        }
      ],
      "trigger": {
        "type": "manual"
      },
      "completion": {},
      "pursuit": {
        "destinations": {
          "email_input": "email"
        },
        "steps": [
          {
            "key": "follow_up",
            "channel": "email",
            "subject": "Follow-up",
            "body": "Thanks for your time."
          }
        ]
      }
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.StrategyConfigurationSaveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">configurationPreflightCreate</a>({ ...params }) -> TremiApi.ConfigurationPreflight</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Inspect the exact draft revision before publishing. Blocking warnings also appear in blockers. You can publish with advisory warnings when can_publish is true. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.configurationPreflightCreate({
  "automation_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "expected_draft_revision": 1
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.ConfigurationDraftToken`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">configurationPublishCreate</a>({ ...params }) -> TremiApi.StrategyConfigurationState</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Publish the reviewed draft and optionally enable the automation. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.configurationPublishCreate({
  automation_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  expected_draft_revision: 2,
  idempotency_key: '47efaba0-5dde-418e-956d-7a03bb715aa6',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.ConfigurationPublicationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">configurationVersionsRetrieve</a>({ ...params }) -> TremiApi.StrategyConfigurationVersion</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieve the exact published configuration of this automation in your organization. Published versions remain available after later edits or disabling. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.configurationVersionsRetrieve({
  automation_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  version: 3,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.AutomationsConfigurationVersionsRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">disableCreate</a>({ ...params }) -> TremiApi.PublicAutomationDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stop the automation from accepting new runs and return its updated state. Its published configuration remains available to read. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.disableCreate({
  automation_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.AutomationsDisableCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">enableCreate</a>({ ...params }) -> TremiApi.PublicAutomationDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Enable the reviewed published version so it can accept new runs. Resolve activation issues and confirm the expected version before submitting. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.enableCreate({
  automation_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.StrategyActivationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">metadataPartialUpdate</a>({ ...params }) -> TremiApi.RunMetadataPatch</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Set caller-chosen metadata keys on this automation in any lifecycle state without changing the draft or published version. Each supplied value replaces its previous value in full. Omitted keys keep their values, and JSON null is stored as a value. Omitting metadata or sending an empty object returns the current metadata without changes. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.metadataPartialUpdate({
  "automation_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "body": {
    "metadata": {
      "external_system": {
        "name": "crm"
      },
      "reviewed": true
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.AutomationsMetadataPartialUpdateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">runsCreate</a>({ ...params }) -> TremiApi.PublicAutomationRunReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Start or schedule a run of an enabled automation. [Get the enabled automation](https://app.tremi.ai/api/public/v1/#tag/automations/operation/automations_retrieve) for its published input names, types and required values. Send those values in `inputs`. Optional metadata stores caller-chosen keys and JSON values for matching in later reads. Keep the same `Idempotency-Key`, inputs, scheduled time, and metadata when retrying a submission. A newly accepted run returns HTTP 201 with `Idempotent-Replay: false`. An exact retry returns the original run receipt with HTTP 200 and `Idempotent-Replay: true`. Reusing the idempotency key for a different run request in the same scope returns HTTP 409. The scope is specific to the automation and the organization API key's identity. Rotating the existing key's secret preserves that identity. A different API key, even for the same organization, can start a duplicate run. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.runsCreate({
  "automation_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "Idempotency-Key": "96cc9dfc-e428-4b15-bb5f-cf552f50524f",
  "inputs": {
    "email": "contact@example.test"
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PublicAutomationRunRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">testDispatchCreate</a>({ ...params }) -> TremiApi.PublicTestDispatchReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Use the current published version and a key from published_steps for a published test. A draft requires **Read / Run / Create**, including after an exact promotion. Use the draft revision from Get configuration. For an initial saved workflow without a shared draft or publication, also send the automation version as expected_initial_version. A replaced or discarded draft and a superseded publication return HTTP 409. Send the exact reviewed source, inputs and digest. This creates a real, immediately due provider dispatch and may incur costs. Acceptance confirms work was created. Check the run and its attempts for delivery. For an uncertain outcome, retry the identical request with the same Idempotency-Key. HTTP 201 accepts new work and HTTP 200 replays an accepted request even after an edit. Reusing the same key for a different request returns HTTP 409. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.testDispatchCreate({
  "automation_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "pursuit_step_key": "follow_up",
  "expected_published_version": 1,
  "expected_preview_digest": "0000000000000000000000000000000000000000000000000000000000000000",
  "Idempotency-Key": "96cc9dfc-e428-4b15-bb5f-cf552f50524f",
  "inputs": {
    "email": "contact@example.test"
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.StrategyTestDispatch`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">testPreviewCreate</a>({ ...params }) -> TremiApi.PublicTestPreviewResult</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Use the current published version and a key from published_steps for a published test. A draft requires **Read / Run / Create**, including after an exact promotion. Use the draft revision from Get configuration. For an initial saved workflow without a shared draft or publication, also send the automation version as expected_initial_version. A replaced or discarded draft and a superseded publication return HTTP 409. Omit inputs to discover the selected fields. Supply inputs to resolve sender, recipient, email copies and content using delivery rules. A preview creates no work and contacts no provider. Review the result before submitting its digest to the test dispatch operation. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.testPreviewCreate({
  "automation_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "pursuit_step_key": "follow_up",
  "expected_published_version": 1,
  "inputs": {
    "email": "contact@example.test"
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.StrategyTestPreview`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">setupOptionsCreate</a>({ ...params }) -> TremiApi.PublicDraftSetupOption[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Find eligible organization resources for a draft. To discover incoming analysis fields, choose a phone_number slot with channel call or chat. Use a returned field's name as parameter_key and inbound_conversation as the condition's step_key. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.setupOptionsCreate({
  slot: {
    key: 'key',
    label: 'label',
    kind: 'connection',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.DraftSetupOptions`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.automations.<a href="/src/api/resources/automations/client/Client.ts">validateCreate</a>({ ...params }) -> TremiApi.StrategyValidationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Check and normalize a proposed automation without saving it. To configure analysis from an incoming Call or Chat, use `inbound_conversation` as the step key and choose a finding from `incoming_analysis_fields` returned by setup options. Use a typed analysis finding to establish human participation or confirmation. A Call can be answered and reach voicemail. A valid result means the draft can be saved. Review warnings using their dot-separated field paths. Resolve each warning with blocks_publication set to true before publishing or enabling. Independent checks can report additional findings while setup is still pending. For configured actions, validation can read provider input fields using the saved capability settings without executing the action. Invalid mappings or unavailable provider metadata can produce advisory warnings, which do not prevent either operation. Repair structural errors using the returned field path, then review the normalized draft and obtain user approval. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.automations.validateCreate({
  "config": {
    "schema_version": 1,
    "inputs": [
      {
        "key": "email",
        "label": "Email address",
        "type": "email"
      }
    ],
    "trigger": {
      "type": "manual"
    },
    "completion": {},
    "pursuit": {
      "destinations": {
        "email_input": "email"
      },
      "steps": [
        {
          "key": "follow_up",
          "channel": "email",
          "subject": "Follow-up",
          "body": "Thanks for your time."
        }
      ]
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.StrategyValidationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AutomationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Capabilities

<details><summary><code>client.capabilities.<a href="/src/api/resources/capabilities/client/Client.ts">appsRetrieve</a>({ ...params }) -> TremiApi.StrategyCapabilityAppListProjection</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return one bounded provider application page. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.capabilities.appsRetrieve({
  provider: 'provider',
  connection: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  cursor: 'cursor',
  limit: 3,
  search: 'search',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.CapabilitiesAppsRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CapabilitiesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.capabilities.<a href="/src/api/resources/capabilities/client/Client.ts">componentsRetrieve</a>({ ...params }) -> TremiApi.StrategyCapabilityListProjection</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return component choices filtered by direction and application. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.capabilities.componentsRetrieve({
  kind: 'event',
  provider: 'provider',
  app_key: 'app_key',
  connection: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  search: 'search',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.CapabilitiesComponentsRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CapabilitiesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.capabilities.<a href="/src/api/resources/capabilities/client/Client.ts">componentsConfigurationRetrieve</a>({ ...params }) -> TremiApi.StrategyCapabilityPropertyListProjection</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return property metadata used to build the component form. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.capabilities.componentsConfigurationRetrieve({
  component_key: 'component_key',
  provider: 'provider',
  version: 'version',
  connection: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.CapabilitiesComponentsConfigurationRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CapabilitiesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.capabilities.<a href="/src/api/resources/capabilities/client/Client.ts">componentsConfigurationBundleRetrieve</a>({ ...params }) -> TremiApi.StrategyCapabilityConfigurationBundleProjection</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Build one read-only component configuration response. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.capabilities.componentsConfigurationBundleRetrieve({
  component_key: 'component_key',
  connection: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  provider: 'provider',
  version: 'version',
  configuration_state_id: 'configuration_state_id',
  configured_properties: 'configured_properties',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.CapabilitiesComponentsConfigurationBundleRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CapabilitiesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.capabilities.<a href="/src/api/resources/capabilities/client/Client.ts">componentsPropertiesOptionsRetrieve</a>({ ...params }) -> TremiApi.StrategyCapabilityOptionListProjection</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return property choices using current upstream property selections. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.capabilities.componentsPropertiesOptionsRetrieve({
  component_key: 'component_key',
  property_key: 'property_key',
  provider: 'provider',
  version: 'version',
  configuration_state_id: 'configuration_state_id',
  configured_properties: 'configured_properties',
  connection: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  search: 'search',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.CapabilitiesComponentsPropertiesOptionsRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CapabilitiesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.capabilities.<a href="/src/api/resources/capabilities/client/Client.ts">providersRetrieve</a>() -> TremiApi.StrategyCapabilityProviderListProjection</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return safe provider metadata without requiring a provider account. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.capabilities.providersRetrieve();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `CapabilitiesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## CommunicationRecords

<details><summary><code>client.communicationRecords.<a href="/src/api/resources/communicationRecords/client/Client.ts">retrieve</a>({ ...params }) -> TremiApi.PublicCommunicationRecord</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Read one exact attempt, including an earlier retry or standalone inbound communication. Review provider observations and Tremi outcomes alongside captured dialogue, SMS text or email content. Set include_recording=true on this detail read to request the stored call recording. A link may expire or point to media removed by retention settings. Repeating this read does not refresh it. Keep the link private and send no Tremi credential to its host. A disclosed link can remain usable after key revocation. Evidence availability depends on what was captured and what provider storage permits. Run analysis withholds credentials and can reflect corrections made after rules ran. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.communicationRecords.retrieve({
  "communication_record_id": "d90b909c-3c08-4c61-ad30-980f30ef7f4d",
  "include_recording": true
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.CommunicationRecordsRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CommunicationRecordsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## ConfiguredCapabilities

<details><summary><code>client.configuredCapabilities.<a href="/src/api/resources/configuredCapabilities/client/Client.ts">list</a>({ ...params }) -> TremiApi.PaginatedPublicConfiguredCapabilityList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List reusable actions and triggers configured for this organization. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.configuredCapabilities.list({
  app_key: 'app_key',
  component_key: 'component_key',
  connection: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  include_archived: true,
  kind: ['action'],
  limit: 1,
  offset: 5,
  ordering: ['-created_at'],
  provider: 'provider',
  search: 'search',
  status: ['active'],
  strategy: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  strategy_run: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.ConfiguredCapabilitiesListRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConfiguredCapabilitiesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.configuredCapabilities.<a href="/src/api/resources/configuredCapabilities/client/Client.ts">create</a>({ ...params }) -> TremiApi.PublicConfiguredCapability</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Save a new draft using the selected provider component, version, connection and property values. Deploy it when the settings are ready to be used by an automation. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.configuredCapabilities.create({
  connection: '28223ad1-5890-4a0a-9ac4-1ba341b2406d',
  name: 'name',
  kind: 'event',
  app_key: 'app_key',
  app_name: 'app_name',
  component_key: 'component_key',
  component_name: 'component_name',
  component_version: 'component_version',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PublicConfiguredCapabilityRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConfiguredCapabilitiesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.configuredCapabilities.<a href="/src/api/resources/configuredCapabilities/client/Client.ts">retrieve</a>({ ...params }) -> TremiApi.PublicConfiguredCapabilityDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Read a saved component selection. Request include_input_contract to discover the exact input fields, including dynamic fields for the saved account and configured selectors. Use the returned keys as mapping destinations and match each field's value type. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.configuredCapabilities.retrieve({
  configured_capability_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  include_input_contract: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.ConfiguredCapabilitiesRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConfiguredCapabilitiesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.configuredCapabilities.<a href="/src/api/resources/configuredCapabilities/client/Client.ts">partialUpdate</a>({ ...params }) -> TremiApi.PublicConfiguredCapability</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Save changes to this configured action or trigger's draft settings. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.configuredCapabilities.partialUpdate({
  "configured_capability_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "name": "Incoming support ticket"
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PatchedPublicConfiguredCapabilityRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConfiguredCapabilitiesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.configuredCapabilities.<a href="/src/api/resources/configuredCapabilities/client/Client.ts">deployCreate</a>({ ...params }) -> TremiApi.PublicConfiguredCapability</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Activate only the dependency version the user confirmed. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.configuredCapabilities.deployCreate({
  configured_capability_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.StrategyConfiguredCapabilityDeployRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConfiguredCapabilitiesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Connections

<details><summary><code>client.connections.<a href="/src/api/resources/connections/client/Client.ts">list</a>({ ...params }) -> TremiApi.PaginatedPublicConnectionList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List this organization's provider accounts and their current connection states. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.connections.list({
  environment: ['production'],
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  include_archived: true,
  limit: 10,
  offset: 2,
  ordering: ['-created_at'],
  provider: ['autotask'],
  search: 'search',
  status: ['active'],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.ConnectionsListRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConnectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.connections.<a href="/src/api/resources/connections/client/Client.ts">create</a>({ ...params }) -> TremiApi.PublicConnection</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a pending Autotask, HTTP, Retell, SendGrid, or Twilio connection. Supply provider metadata here and the credential through the secret endpoint. Authorize Pipedream accounts with a Connect link. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.connections.create({
  name: 'Service desk',
  provider: 'autotask',
  external_account_id: 'api@example.com',
  external_app_key: 'tracking-identifier',
  config: {
    api_root_url: 'https://webservices.example.autotask.net/atservicesrest/',
    api_config: {},
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PublicConnectionCreate`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConnectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.connections.<a href="/src/api/resources/connections/client/Client.ts">retrieve</a>({ ...params }) -> TremiApi.PublicConnection</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Read the provider, account identity, current validation state and any available webhook URL for this connection. Credentials are write-only. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.connections.retrieve({
  connection_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.ConnectionsRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConnectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.connections.<a href="/src/api/resources/connections/client/Client.ts">secretUpdate</a>({ ...params }) -> TremiApi.PublicConnection</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Set a write-only credential on an existing native provider connection. Repeating the same value preserves the current validation. A different value requires revalidation. Archived connections must be restored first, and credentials in use cannot be replaced. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.connections.secretUpdate({
  connection_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  secret: 'secret',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PublicConnectionSecret`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConnectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.connections.<a href="/src/api/resources/connections/client/Client.ts">validateCreate</a>({ ...params }) -> TremiApi.PublicConnection</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Validate saved credentials and discover provider resources. Retell and Twilio validate their accounts and import eligible numbers. SendGrid imports verified senders. HTTP validates the local HTTPS origin and authentication configuration. Check the returned status and error code for the outcome. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.connections.validateCreate({
  connection_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.ConnectionsValidateCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ConnectionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Organization

<details><summary><code>client.organization.<a href="/src/api/resources/organization/client/Client.ts">retrieve</a>() -> TremiApi.PublicOrganization</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Read the organization selected by the supplied API key and confirm the key's scope and expiration. Use `environment.app_url` as the base for Tremi dashboard links. Call this endpoint when you need organization details, including after an `organization` event. Opening or reconnecting the event stream uses the API key alone. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.organization.retrieve();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `OrganizationClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Pipedream

<details><summary><code>client.pipedream.<a href="/src/api/resources/pipedream/client/Client.ts">accountsSyncCreate</a>({ ...params }) -> TremiApi.PublicConnection</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Complete a Connect session with an account verified in this organization. The call reuses the connection when Pipedream has already completed the session. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pipedream.accountsSyncCreate({
  account_id: 'account_id',
  name: 'name',
  session_id: '66cfe747-9df2-424a-aa8a-ed95ae705e26',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PublicPipedreamAccountSync`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PipedreamClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.pipedream.<a href="/src/api/resources/pipedream/client/Client.ts">appsCatalogRetrieve</a>() -> TremiApi.PipedreamAppCatalog</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Browse the app catalog before starting a Connect session. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pipedream.appsCatalogRetrieve();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `PipedreamClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.pipedream.<a href="/src/api/resources/pipedream/client/Client.ts">connectSessionsRetrieve</a>({ ...params }) -> TremiApi.PipedreamConnectSessionStatus</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Read the status and resulting connection of a sign-in started by this key. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pipedream.connectSessionsRetrieve({
  session_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PipedreamConnectSessionsRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PipedreamClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.pipedream.<a href="/src/api/resources/pipedream/client/Client.ts">connectTokenCreate</a>({ ...params }) -> TremiApi.PipedreamConnectTokenResult</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Start a short-lived sign-in session. Open the returned Connect link for the person authorizing the app. Poll the session to retrieve the resulting connection. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.pipedream.connectTokenCreate();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PublicPipedreamConnectTokenRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PipedreamClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Recipes

<details><summary><code>client.recipes.<a href="/src/api/resources/recipes/client/Client.ts">strategyRecipeList</a>() -> TremiApi.StrategyRecipeList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Browse published recipes your organization can use to build an automation. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.recipes.strategyRecipeList();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `RecipesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.recipes.<a href="/src/api/resources/recipes/client/Client.ts">strategyRecipeRetrieve</a>({ ...params }) -> TremiApi.StrategyRecipe</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Read the current published version of a recipe available to your organization. The response includes its key, version, name, category and a `document` with the automation template, setup slots and provenance. Use the key and version when finding compatible resources, previewing bindings or creating a draft. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.recipes.strategyRecipeRetrieve({
  recipe_key: 'recipe_key',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.StrategyRecipeRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RecipesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.recipes.<a href="/src/api/resources/recipes/client/Client.ts">create</a>({ ...params }) -> TremiApi.PublicAutomationDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create an independent organization draft after binding validation. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.recipes.create({
  recipe_key: 'recipe_key',
  version: 8,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.StrategyRecipeCopy`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RecipesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.recipes.<a href="/src/api/resources/recipes/client/Client.ts">prepareCreate</a>({ ...params }) -> TremiApi.RecipePrepared</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Validate the selected version and every organization-owned binding. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.recipes.prepareCreate({
  recipe_key: 'recipe_key',
  version: 8,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.StrategyRecipePrepare`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RecipesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.recipes.<a href="/src/api/resources/recipes/client/Client.ts">slotOptionsCreate</a>({ ...params }) -> TremiApi.RecipeSlotOption[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Resolve dependencies using the same scoped choices as preparation. Minimum key scope is **Read/Run/Create**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.recipes.slotOptionsCreate({
  recipe_key: 'recipe_key',
  version: 9,
  slot: 'slot',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RecipeSlotOptionsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RecipesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## RunGroups

<details><summary><code>client.runGroups.<a href="/src/api/resources/runGroups/client/Client.ts">list</a>({ ...params }) -> TremiApi.PaginatedPublicRunGroupList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return batches in the organization, newest first by default. A recipient can match any member of a batch. Each matching batch still reports counts for all its members. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runGroups.list({
  "limit": 25,
  "search": "contact@example.test",
  "metadata": "{\"source\": {\"system\": \"crm\"}, \"reviewed\": false}"
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunGroupsListRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunGroupsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runGroups.<a href="/src/api/resources/runGroups/client/Client.ts">retrieve</a>({ ...params }) -> TremiApi.PublicRunGroup</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Read current group status, member counts, metadata and available controls. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runGroups.retrieve({
  group_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunGroupsRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunGroupsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runGroups.<a href="/src/api/resources/runGroups/client/Client.ts">cancelCreate</a>({ ...params }) -> TremiApi.PublicRunGroupAction</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Request cancellation of eligible runs. Finished and otherwise ineligible runs remain unchanged. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runGroups.cancelCreate({
  group_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunGroupsCancelCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunGroupsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runGroups.<a href="/src/api/resources/runGroups/client/Client.ts">metadataPartialUpdate</a>({ ...params }) -> TremiApi.RunMetadataPatch</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Set caller-chosen metadata keys on this run group at any stage, including after completion. Each supplied value replaces its previous value in full. Omitted keys keep their values, and JSON null is stored as a value. Omitting metadata or sending an empty object returns the current metadata without changes. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runGroups.metadataPartialUpdate({
  "group_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "body": {
    "metadata": {
      "reviewed": true,
      "source": {
        "record_id": "0012"
      }
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunGroupsMetadataPartialUpdateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunGroupsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runGroups.<a href="/src/api/resources/runGroups/client/Client.ts">pauseCreate</a>({ ...params }) -> TremiApi.PublicRunGroupAction</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Pause remaining scheduled and active workflows. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runGroups.pauseCreate({
  group_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunGroupsPauseCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunGroupsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runGroups.<a href="/src/api/resources/runGroups/client/Client.ts">resumeCreate</a>({ ...params }) -> TremiApi.PublicRunGroupAction</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Resume paused workflows while preserving their due times. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runGroups.resumeCreate({
  group_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunGroupsResumeCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunGroupsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runGroups.<a href="/src/api/resources/runGroups/client/Client.ts">rowsList</a>({ ...params }) -> TremiApi.PaginatedPublicRunGroupRowList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List accepted rows in batch order. Each entry maps the caller's row_id to a run_id. Use the run ID to retrieve current status, analysis or actions. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runGroups.rowsList({
  group_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  limit: 9,
  offset: 4,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunGroupsRowsListRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunGroupsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Runs

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">list</a>({ ...params }) -> TremiApi.PaginatedPublicAutomationRunList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return the organization's automation runs, newest first by default. Search by an exact run UUID, the current automation name or description, or a communication recipient. Matching applies before paging, including to runs in batches. Other filters further narrow the results. The communication_run field identifies the linked run in Tremi when available. The recipient projection provides visible destinations, saved contact names, and an eligible configured fallback. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.list({
  "limit": 25,
  "search": "contact@example.test",
  "metadata": "{\"source\": {\"record_id\": \"run-001\"}}",
  "ordering": [
    "-created_at"
  ]
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunsListRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">retrieve</a>({ ...params }) -> TremiApi.PublicAutomationRun</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Check the run's progress and outcome. Use its id for Automation API requests and its communication_run identifier to open the linked run in Tremi when available. The same recipient projection as the run list identifies eligible contacts and destinations. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.retrieve({
  run_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunsRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">acknowledgeCreate</a>({ ...params }) -> TremiApi.PublicAutomationRun</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Release the displayed follow-up actions. If a previously acknowledged stage was paused by organization suspension, this continues its pending or scheduled work. Earlier failures keep their recorded outcomes. Confirm possible duplicate effects only when the run's acknowledgment state requires it for a retry. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.acknowledgeCreate({
  run_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  acknowledgment_revision: 3,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.StrategyRunAcknowledge`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">actionsList</a>({ ...params }) -> TremiApi.PaginatedPublicActionExecutionList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

View the status and available controls for manual and completion actions in a run. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.actionsList({
  run_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  limit: 123,
  offset: 8,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunsActionsListRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">analysisRetrieve</a>({ ...params }) -> TremiApi.StrategyAnalysisReview</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Read the run's analysis results, including current corrections and computed values. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.analysisRetrieve({
  run_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunsAnalysisRetrieveRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">analysisPartialUpdate</a>({ ...params }) -> TremiApi.StrategyAnalysisReview</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Save a writer's correction batch, or reject a stale revision with 409. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.analysisPartialUpdate({
  run_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.PatchedStrategyAnalysisCorrection`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">cancelCreate</a>({ ...params }) -> TremiApi.PublicAutomationRun</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Cancel an active run while preserving already-started attempts. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.cancelCreate({
  run_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunsCancelCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">dispatchesList</a>({ ...params }) -> TremiApi.PaginatedPublicRunDispatchList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return outreach steps in execution order. Scheduled and paused steps appear before execution with a null dispatch ID and no attempts. Plans cancelled before dispatch and runs without outreach return an empty list. When dispatches are created, each step includes its recorded attempts in attempt order. Minimum key scope is **Read**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.dispatchesList({
  run_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  limit: 3,
  offset: 1,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunsDispatchesListRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">dispatchesCancelCreate</a>({ ...params }) -> TremiApi.PublicDispatchCancellation</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Use a persisted dispatch_id from the run's dispatch list. Null IDs represent planned work and cannot be cancelled individually. Scheduled, queued and paused dispatches can be cancelled. Repeating cancellation returns the cancelled status. Work that has started or reached another terminal state returns HTTP 409. Refresh the dispatch list to see the actual outcome. This targets only the selected communication. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.dispatchesCancelCreate({
  "run_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "dispatch_id": "d90b909c-3c08-4c61-ad30-980f30ef7f4d"
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunsDispatchesCancelCreateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">metadataPartialUpdate</a>({ ...params }) -> TremiApi.RunMetadataPatch</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Set caller-chosen metadata keys on this run at any stage, including after completion. Each supplied value replaces its previous value in full. Omitted keys keep their values, and JSON null is stored as a value. Omitting metadata or sending an empty object returns the current metadata without changes. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.metadataPartialUpdate({
  "run_id": "9e87fed6-5634-4f62-b06c-f71f2c14463f",
  "body": {
    "metadata": {
      "reviewed": true,
      "source": {
        "record_id": "0012"
      }
    }
  }
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.RunsMetadataPartialUpdateRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">resumeReviewCreate</a>({ ...params }) -> TremiApi.PublicAutomationRun</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Resume the displayed gate without retrying earlier actions. Minimum key scope is **Read/Run**.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.resumeReviewCreate({
  run_id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  acknowledgment_revision: 2,
  analysis_revision: 7,
  review_action_id: 'e05bf396-c1fa-4c58-a867-bf9857f16171',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `TremiApi.StrategyRunResumeReview`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Resource events

Subscribe with a caller-supplied organization API key. The SDK shares one
socket across listeners on a client. It authenticates again after a temporary
disconnect and signals ready after every successful organization join. Fetch
current state on each ready signal. Events are best-effort invalidations. Use
the REST read scopes and existing object permissions to determine access.
The SDK stops retrying when authentication fails. Replace or reauthorize the
key before subscribing again.

| Minimum key scope | Resources                                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------------- |
| Read              | `actions`, `automations`, `communication-records`, `organization`, `run-dispatches`, `run-groups`, `runs` |
| Read/Run/Create   | `automation-configurations`, `configured-capabilities`, `connections`                                     |

Every event has type `resource.changed` and a public resource name. When
present, `id` gives the public identity to use for a REST refetch. When it is
absent, refresh the relevant collection or the resources you already track.
With the current organization-aware event contract, a `run-dispatches` event
gives the public run ID. Refresh that run's dispatch list with
`client.runs.dispatchesList({ run_id: event.id })` in TypeScript or
`client.runs.dispatches_list(run_id=event.id)` in Python when the ID is present.

On versions that expose the organization resource, a Read key can also
receive `organization` events. The ID is the organization ID. Call
`client.organization.retrieve()` when your app needs organization details,
such as at app startup or after an organization event. Await the call in
TypeScript and async Python. Opening an event stream and reconnecting use
WebSocket authentication only.

Reload state you need with the existing SDK methods. In concurrent readers,
discard an older read if a newer notification starts a replacement read.
Treat browser and extension keys as caller-managed secrets. Never embed a
shared organization API key in distributed JavaScript or extension assets.

```ts
import { TremiApiClient } from "@wattson-health/tremi-sdk";

export function watchRuns(tremi: TremiApiClient, openRunId: string) {
  let listRequest = 0;
  let runRequest = 0;

  async function refreshList() {
    const request = ++listRequest;
    const page = await tremi.runs.list({ limit: 25 });
    if (request === listRequest) console.log(page.results);
  }

  async function refreshRun() {
    const request = ++runRequest;
    const run = await tremi.runs.retrieve({ run_id: openRunId });
    if (request === runRequest) console.log(run);
  }

  async function refreshVisible() {
    await Promise.all([refreshList(), refreshRun()]);
  }

  const unsubscribe = tremi.events.onEvent(
    (event) => {
      if (event.resource !== "runs") return;
      if (event.id === undefined || event.id === openRunId)
        return refreshVisible();
      return refreshList();
    },
    { onReady: refreshVisible, onError: console.error },
  );

  return () => {
    ++listRequest;
    ++runRequest;
    unsubscribe();
  };
}
```

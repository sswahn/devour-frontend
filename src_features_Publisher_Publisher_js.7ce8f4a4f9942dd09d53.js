"use strict";
(Array.isArray(self["webpackChunkdevour_frontend"]) ? self["webpackChunkdevour_frontend"] : (self["webpackChunkdevour_frontend"] = [])).push([["src_features_Publisher_Publisher_js"],{

/***/ 1907
/*!*********************************************!*\
  !*** ./src/features/Publisher/Publisher.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ 6540);
/* harmony import */ var _hooks_useComposition__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks/useComposition */ 2158);
/* harmony import */ var _hooks_useSidecar__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/useSidecar */ 7083);
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../config */ 5474);
/* harmony import */ var _utilities_errorHandler__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utilities/errorHandler */ 8403);
/* harmony import */ var _utilities_storage__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utilities/storage */ 1536);
/* harmony import */ var _utilities_server__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utilities/server */ 8754);
/* harmony import */ var _utilities_validate__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utilities/validate */ 1135);
/* harmony import */ var _utilities_database__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utilities/database */ 2584);
/* harmony import */ var _components_BackButton_BackButton__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../components/BackButton/BackButton */ 4964);
/* harmony import */ var _components_Input_Input__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/Input/Input */ 9148);
/* harmony import */ var _components_TextArea_TextArea__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/TextArea/TextArea */ 370);
/* harmony import */ var _Publisher_module_css__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./Publisher.module.css */ 8058);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! react/jsx-runtime */ 4848);














function Publisher({
  openEditor
}) {
  const {
    composition
  } = (0,_hooks_useComposition__WEBPACK_IMPORTED_MODULE_1__["default"])();
  const {
    data
  } = (0,_hooks_useSidecar__WEBPACK_IMPORTED_MODULE_2__["default"])();
  const [input, setInput] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => _utilities_storage__WEBPACK_IMPORTED_MODULE_5__["default"].local.get(_config__WEBPACK_IMPORTED_MODULE_3__.storage.publisher) ?? {
    location: '',
    description: ''
  });
  const [loading, setLoading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [message, setMessage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [errors, setErrors] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({});
  const onChange = ({
    target: {
      id,
      value
    }
  }) => {
    setInput(prev => ({
      ...prev,
      [id]: value
    }));
  };

  // final submit should resemble:
  // set to queue in indexeddb
  // then delete all other local persistance.
  // then hand off to the service worker to handle
  // upload requests 
  const onSubmit = async event => {
    event.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData(event.target);
      const location = formData.get(_config__WEBPACK_IMPORTED_MODULE_3__.field.location).trim();
      const description = formData.get(_config__WEBPACK_IMPORTED_MODULE_3__.field.description).trim();
      const queue = {
        composition: composition,
        sidecar: data.length ? data : [],
        location: _utilities_validate__WEBPACK_IMPORTED_MODULE_7__["default"].location(location),
        description: _utilities_validate__WEBPACK_IMPORTED_MODULE_7__["default"].description(description)
      };
      console.log('queue data: ', data);
      await (0,_utilities_database__WEBPACK_IMPORTED_MODULE_8__["default"])().put({
        id: _config__WEBPACK_IMPORTED_MODULE_3__.storage.queue,
        queue
      });
      setMessage('Your content was submitted successfully!');

      // The Following is temporary. It will eventually be offloaded,
      // to the service worker.

      // retrieve presigned key and initiate text storage
      const request = {
        captions: data.captions,
        location: data.location,
        description: data.description
      };
      // const response = await server.post(config.api.publish, request)

      // then send to S3 { blob: composition.blob, key: response.key, etc. } 
    } catch (error) {
      ;(0,_utilities_errorHandler__WEBPACK_IMPORTED_MODULE_4__.errorHandler)(error, setErrors);
    } finally {
      setLoading(false);
    }
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    _utilities_storage__WEBPACK_IMPORTED_MODULE_5__["default"].local.set(_config__WEBPACK_IMPORTED_MODULE_3__.storage.publisher, input);
  }, [input]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("section", {
    className: _Publisher_module_css__WEBPACK_IMPORTED_MODULE_12__["default"].publisher,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_components_BackButton_BackButton__WEBPACK_IMPORTED_MODULE_9__["default"], {
        overlay: "publisher",
        close: openEditor
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)("form", {
        onSubmit: onSubmit,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_components_Input_Input__WEBPACK_IMPORTED_MODULE_10__["default"], {
          id: _config__WEBPACK_IMPORTED_MODULE_3__.field.location,
          type: "text",
          label: "Location",
          inputMode: "text",
          value: input.location,
          onChange: onChange,
          error: errors.location,
          required: true
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_components_TextArea_TextArea__WEBPACK_IMPORTED_MODULE_11__["default"], {
          id: _config__WEBPACK_IMPORTED_MODULE_3__.field.description,
          label: "Description",
          value: input.description,
          onChange: onChange,
          error: errors.description,
          required: true
        }), !message && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("button", {
          type: "submit",
          disabled: loading,
          children: "Submit"
        }), message && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("p", {
          children: message
        })]
      })]
    })
  });
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Publisher);

/***/ },

/***/ 8058
/*!*****************************************************!*\
  !*** ./src/features/Publisher/Publisher.module.css ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// extracted by mini-css-extract-plugin
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"publisher":"qlaG5Gv1ORFLSpP42REH"});

/***/ }

}]);
//# sourceMappingURL=src_features_Publisher_Publisher_js.7ce8f4a4f9942dd09d53.js.map